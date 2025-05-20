export default class {
    constructor(viewer, position, style) {
        if (!position) return;
        this.viewer = viewer;
        this.style = style;
        this.position = position;
        this.addModels();
    }

    addModels() {
        this.models = [];
        for (let i = 0; i < this.style.count + 1; i++) {
            let url = this.style.url;
            if (i == this.style.count) { //判断顶盖
                if (!this.style.topUrl) return;
                url = this.style.topUrl
            }

            const hpr = Cesium.HeadingPitchRoll.fromDegrees(this.style.heading || 0, 0, 0);
            const matrix = Cesium.Transforms.headingPitchRollToFixedFrame(this.position, hpr);

            let translation = new Cesium.Cartesian3(0, 0, i * this.style.spacing);
            translation = Cesium.Matrix4.fromTranslation(translation, translation)
            Cesium.Matrix4.multiply(matrix, translation, matrix);

            let primitive = this.viewer.scene.primitives.add(
                Cesium.Model.fromGltf({
                    url: url,
                    modelMatrix: matrix
                })
            );

            this.models.push({
                primitive: primitive,
                originMat4: matrix.clone()
            })
        }
    }

    openAll(height, time) {
        // this.reset();
        if (this.isOpening || this.isOpened) return;
        //5000毫秒内展开完成 50毫秒执行一次 共执行100次
        time = time || 3000; //总时间 (毫秒)
        const interval = 10;
        let count = time / interval; //执行次数
        //第0层不变  从1层开始
        for (let i = 1; i < this.models.length; i++) {
            const element = this.models[i];
            //计算每层展开后的位置
            if (i == 1) {
                element.openHeight = this.style.spacing + height; //第1层高度为0层高度+ 间隔
            } else {
                element.openHeight = this.models[i - 1].openHeight + this.style.spacing + height; //前一层高度+间隔
            }

            element.increment = element.openHeight / count; //每项对应的增量
            element.currentOpenHeight = 0; //当前展开高度
        }

        let clearIntervalNum = setInterval(e => {
            for (let i = 1; i < this.models.length; i++) {
                const item = this.models[i];
                let matrix = item.primitive.modelMatrix;

                let translation = new Cesium.Cartesian3(0, 0, item.increment);
                translation = Cesium.Matrix4.fromTranslation(translation, translation)
                Cesium.Matrix4.multiply(matrix, translation, matrix);
                item.primitive.modelMatrix = matrix;

                item.currentOpenHeight = item.currentOpenHeight + item.increment;
                //清除定时执行器
                if (item.currentOpenHeight >= item.openHeight) {
                    clearInterval(clearIntervalNum);
                    this.clearIntervalNum = undefined;
                    this.isOpened = true; //展开完成
                    this.isOpening = false;
                }
            }
        }, interval);
        this.clearIntervalNum = clearIntervalNum;
    }

    mergeAll() {
        if (!this.isOpened) return; //未展开
        const interval = 10;
        let clearIntervalNum = setInterval(e => {
            for (let i = 1; i < this.models.length; i++) {
                const item = this.models[i];
                let matrix = item.primitive.modelMatrix;

                let translation = new Cesium.Cartesian3(0, 0, -item.increment);
                translation = Cesium.Matrix4.fromTranslation(translation, translation)
                Cesium.Matrix4.multiply(matrix, translation, matrix);
                item.primitive.modelMatrix = matrix;

                item.currentOpenHeight = item.currentOpenHeight - item.increment;
                //清除定时执行器
                if (item.currentOpenHeight <= 0) {
                    clearInterval(clearIntervalNum);
                    this.clearIntervalNum = undefined;
                    this.isOpened = false;
                }
            }
        }, interval);

        this.clearIntervalNum = clearIntervalNum;
    }

    showFloor(floorNum) {
        //this.reset(); //重置所有 
        //指定层级之上的楼层隐藏 之下的显示
        for (let i = 0; i < this.models.length; i++) {
            const item = this.models[i];
            item.primitive.show = i + 1 <= floorNum;
        }
    }

    reset() {
        if (this.clearIntervalNum) {
            clearInterval(this.clearIntervalNum);
            this.clearIntervalNum = undefined;
        }
        //第0层不变  从1层开始

        for (let i = 1; i < this.models.length; i++) {
            const element = this.models[i];
            element.primitive.modelMatrix = element.originMat4.clone();
            element.primitive.show = true;
        }
        this.isOpened = false;
        this.isOpening = false;
    }

    remove() {
        this.reset();
        this.models.forEach(item => {
            this.viewer.scene.primitives.remove(item);
        })

    }
}