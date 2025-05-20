export default class {
    constructor(viewer) {
        this.viewer = viewer;
    }

    //设置透明度
    setAlpha(alpha) {
        this.viewer.scene.globe.translucency.frontFaceAlpha = alpha;
    }

    //启用
    activate() {
        this.viewer.scene.screenSpaceCameraController.enableCollisionDetection = false;
        this.viewer.scene.globe.translucency.enabled = true; //可用透明度 
        this.viewer.scene.globe.translucency.frontFaceAlpha = 0.8; //默认设置为0.8
    }

    //禁用
    deactivate() {
        this.viewer.scene.screenSpaceCameraController.enableCollisionDetection = true;
        this.viewer.scene.globe.translucency.enabled = false; //可用透明度 
    }
}