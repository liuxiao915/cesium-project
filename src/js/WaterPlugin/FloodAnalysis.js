export default class {
    constructor(viewer, positions, options) {
        this.viewer = viewer;
        this.positions = positions;
        this.options = options || {};
        this.increment = this.options.speed / 1000; //speed 米/豪秒
        this.StartEvent = new Cesium.Event(); //开始
        this.EndEvent = new Cesium.Event(); //结束
        this.HeightChangeEvent = new Cesium.Event(); //高度改变
    }

    start() {
        this.removeRenderEvent();
        this.clearPrimitive();

        let degreesArrayHeights = this.getDegreesArrayHeights(this.positions);
        this.polygonHierarchy = new Cesium.PolygonHierarchy(
            Cesium.Cartesian3.fromDegreesArrayHeights(degreesArrayHeights)
        );
        this.extrudedHeight = this.options.minHeight || 0;
        let geometry = this.createGeometry(this.polygonHierarchy);
        this.createPromitive(geometry);

        this.addRenderEvent();
    }

    addRenderEvent() {
        let that = this;
        this.clearIntervalId = setInterval(() => {
            that.extrudedHeight += that.increment * 50;
            if (that.extrudedHeight >= that.options.maxHeight) {
                that.removeRenderEvent();
            }

            that.clearPrimitive();
            const geometry = that.createGeometry(that.polygonHierarchy);
            that.createPromitive(geometry);
        }, 50);
    }

    //清除
    removeRenderEvent() {
        clearInterval(this.clearIntervalId);
    }

    clearPrimitive() {
        if (this.primitive) {
            this.viewer.scene.primitives.remove(this.primitive);
            this.primitive = undefined;
        }
    }

    createGeometry(polygonHierarchy) {
        let polygonGeometry = new Cesium.PolygonGeometry({
            polygonHierarchy: polygonHierarchy,
            perPositionHeight: true, //使用z坐标 否则高度从0开始
            extrudedHeight: this.extrudedHeight, //拉伸高度
        });
        return polygonGeometry;
    }

    createPromitive(polygonGeometry) {
        this.primitive = this.createExtrudedPolygon(polygonGeometry);
    }

    //创建拉伸的多边形对象
    createExtrudedPolygon(polygonGeometry) {
        return this.viewer.scene.primitives.add(
            new Cesium.ClassificationPrimitive({
                geometryInstances: new Cesium.GeometryInstance({
                    geometry: Cesium.PolygonGeometry.createGeometry(polygonGeometry),
                    attributes: {
                        color: Cesium.ColorGeometryInstanceAttribute.fromColor(
                            this.options.color || Cesium.Color.fromRandom({ alpha: 0.8 })
                        ),
                        show: new Cesium.ShowGeometryInstanceAttribute(true),
                    },
                }),
                classificationType: Cesium.ClassificationType.BOTH,
                asynchronous: false
            })
        );
    }

    //坐标转换
    getDegreesArrayHeights(positions) {
        let ds = [];
        positions.forEach(p => {
            const c = Cesium.Cartographic.fromCartesian(p);
            ds.push(Cesium.Math.toDegrees(c.longitude));
            ds.push(Cesium.Math.toDegrees(c.latitude));
            ds.push(this.options.minHeight || 0);
        });
        return ds;
    }
}