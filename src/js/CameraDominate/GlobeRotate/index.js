export default class {
    constructor(viewer, angle) {
        this.viewer = viewer;
        this.rAngle = Cesium.Math.toRadians(angle || -.05);
    }

    //开始旋转
    activate() {
        if (this.removeEvent) {
            this.deactivate();
        }
        this.removeEvent = this.viewer.scene.postRender.addEventListener(this.postRenderEvent, this);
    }

    postRenderEvent() {
        this.viewer.scene.camera.rotate(Cesium.Cartesian3.UNIT_Z, this.rAngle);
    }

    //结束旋转
    deactivate() {
        this.viewer.scene.postRender.removeEventListener(this.postRenderEvent, this);
        this.removeEvent = undefined;
    }
}