export default class {
    constructor(viewer, position, style) {
        this.viewer = viewer;
        this.position = position;
        this.style = style || {};
        this.addModel();
    }

    addModel() {
        let hpr = new Cesium.HeadingPitchRoll(
            Cesium.Math.toRadians(0),
            Cesium.Math.toRadians(0),
            Cesium.Math.toRadians(0)
        )
        let r = Cesium.Math.toRadians(this.style.speed || 2);
        this.modelEntity = this.viewer.entities.add({
            position: this.position,
            //旋转起来
            orientation: new Cesium.CallbackProperty(e => {
                hpr.heading += r;
                return Cesium.Transforms.headingPitchRollQuaternion(this.position, hpr);
            }, false),
            model: {
                uri: this.style.modelUrl,
                scale: this.style.scale || 1,
            }
        });
    }

    remove() {
        this.viewer.entities.remove(this.modelEntity);
    }
}