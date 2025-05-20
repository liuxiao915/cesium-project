//绕点旋转
export default class {
    constructor(viewer, position, angle) {
        this.viewer = viewer;
        this.position = position;
        this.rAngle = angle || 0.05;
    }

    //开始旋转
    activate() {
        if (this.entity) this.deactivate();
        this.heading = 0; // 朝向
        this.offset = new Cesium.HeadingPitchRange(Cesium.Math.toRadians(this.heading), Cesium.Math.toRadians(-45), 2000);
        this.entity = this.viewer.entities.add({
            position: this.position,
            point: {
                pixelSize: 10,
                color: Cesium.Color.RED.withAlpha(0.01),
            }
        });
        this.viewer.zoomTo(this.entity, this.offset).then(() => {
            this.viewer.scene.screenSpaceCameraController.enableInputs = false;
            this.viewer.clock.onTick.addEventListener(this.postRenderEvent, this);
        });
    }

    postRenderEvent() {
        this.heading -= this.rAngle;
        this.offset = new Cesium.HeadingPitchRange(Cesium.Math.toRadians(this.heading), Cesium.Math.toRadians(-45), 2000);
        this.viewer.zoomTo(this.entity, this.offset);
    }

    //结束旋转
    deactivate() {
        this.viewer.clock.onTick.removeEventListener(this.postRenderEvent, this);
        this.viewer.scene.screenSpaceCameraController.enableInputs = true;
        this.viewer.entities.remove(this.entity);
        this.entity = undefined;
    }
}