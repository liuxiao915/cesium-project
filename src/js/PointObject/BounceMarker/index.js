export default class {
    constructor(viewer, position, style) {
        this.viewer = viewer;
        this.position = position;
        let c = Cesium.Cartographic.fromCartesian(position);
        this.lng = Cesium.Math.toDegrees(c.longitude);
        this.lat = Cesium.Math.toDegrees(c.latitude);
        this.height = c.height;
        this.style = style || {
            image: "static/images/marker/mark3.png", //图标
            bounceHeight: 100, //高度
            increment: 0.05, //增量
        };
        this.add();
    }

    add() {
        let h = this.height + this.style.bounceHeight;
        let t = 0;
        let cH = 0;
        this.bounceMarker = this.viewer.entities.add({
            position: new Cesium.CallbackProperty(e => {
                cH += this.style.increment;
                t = t + cH;
                if (t > this.style.bounceHeight) {
                    t = this.style.bounceHeight;
                    cH *= -1;
                    cH *= 0.55;
                }
                return Cesium.Cartesian3.fromDegrees(this.lng, this.lat, h - t);
            }),
            billboard: {
                image: this.style.image,
            }
        });

        this.bounceMarker.bounce = e => {
            this.bounce();
        }
    }

    //弹跳 删掉重新创建
    bounce() {
        this.remove();
        this.add();
    }

    remove() {
        this.viewer.entities.remove(this.bounceMarker);
    }
}