//景深效果
export default class {
    constructor(viewer) {
        this.viewer = viewer;
        this.stage = Cesium.PostProcessStageLibrary.createDepthOfFieldStage();
        this.viewer.scene.postProcessStages.add(this.stage);

        let uniforms = this.stage.uniforms;
        uniforms.focalDistance = 87; //焦距
        uniforms.delta = 1;
        uniforms.sigma = 3.78;
        uniforms.stepSize = 2.46; //步长

        this.stage.enabled = true;

    }

    updateStyle(style) {
        this.stage.uniforms.focalDistance = style.focalDistance; //焦距
        this.stage.uniforms.delta = style.delta;
        this.stage.uniforms.sigma = style.sigma;
        this.stage.uniforms.stepSize = style.stepSize; //步长 
    }

    getStyle() {
        return {
            focalDistance: this.stage.uniforms.focalDistance, //焦距
            delta: this.stage.uniforms.delta,
            sigma: this.stage.uniforms.sigma,
            stepSize: this.stage.uniforms.stepSize //步长 
        }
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