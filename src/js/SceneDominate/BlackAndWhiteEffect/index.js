//夜视效果
export default class {
    constructor(viewer) {
        this.viewer = viewer;
        this.stage = Cesium.PostProcessStageLibrary.createBlackAndWhiteStage();
        this.viewer.scene.postProcessStages.add(this.stage);
        this.stage.enabled = true;
    }

    set enabled(val) {
        this.stage.enabled = val;
    }

    get enabled() {
        return this.stage.enabled;
    }

    remove() {
        this.viewer.scene.postProcessStages.remove(this.stage);
    }
}