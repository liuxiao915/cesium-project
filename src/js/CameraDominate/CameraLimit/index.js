export default class {
    constructor(viewer, position, options) {
        this.viewer = viewer;
        this.position = position;
        this.options = options || {};
        this.initLimit();
    }

    //初始化视角限定
    initLimit() {
        this.addLimitEllipsoid(this.position, this.options.radius || 1000);
        this.viewer.camera.moveEnd.addEventListener(this.cameraMoveEndEventHnadle, this)
    }

    //相机视角移动事件处理函数
    cameraMoveEndEventHnadle() {
        let p = this.viewer.camera.position; //相机位置
        let distance = Cesium.Cartesian3.distance(p, Cesium.Cartesian3.fromDegrees(108, 25, 0)); //两个点的距离
        if (distance > 2000) {
            this.viewer.camera.flyTo(this.defaultView);
        } else {
            this.defaultView = {
                destination: Cesium.Cartesian3.clone(this.viewer.camera.position),
                orientation: {
                    heading: this.viewer.camera.heading,
                    pitch: this.viewer.camera.pitch,
                    roll: this.viewer.camera.roll
                },
                duration: 1
            }
        }
    }

    //添加范围球
    addLimitEllipsoid(position, radius) {
        this.ellipsoid = this.viewer.entities.add({
            position: position,
            show: this.options.debugExtent,
            ellipsoid: {
                radii: new Cesium.Cartesian3(radius, radius, radius),
                maximumCone: Cesium.Math.toRadians(90),
                material: Cesium.Color.RED.withAlpha(0.1),
                subdivisions: 128,
                stackPartitions: 32,
                slicePartitions: 32,
                outline: true,
                outlineColor: Cesium.Color.AQUA.withAlpha(1)
            },
        });
    }

    destroy() {
        this.viewer.camera.moveEnd.removeEventListener(this.cameraMoveEndEventHnadle, this);
        this.viewer.entities.remove(this.ellipsoid);
    }
}