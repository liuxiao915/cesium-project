//马赛克效果
export default class {
    constructor(viewer) {
        this.viewer = viewer;
        this.stage = new Cesium.PostProcessStage({
            fragmentShader: 'uniform sampler2D colorTexture; \n                                varying vec2 v_textureCoordinates; \n                                const int KERNEL_WIDTH=16; \n                                void main(void) \n                                { \n                                    vec2 step = 1.0 / czm_viewport.zw; \n                                    vec2 integralPos = v_textureCoordinates - mod(v_textureCoordinates, 8.0 * step); \n                                    vec3 averageValue = vec3(0.0); \n                                    for (int i = 0; i < KERNEL_WIDTH; i++) \n                                    { \n                                        for (int j = 0; j < KERNEL_WIDTH; j++) \n                                        { \n                                            averageValue += texture2D(colorTexture, integralPos + step * vec2(i, j)).rgb; \n                                        } \n                                    } \n                                    averageValue /= float(KERNEL_WIDTH * KERNEL_WIDTH); \n                                    gl_FragColor = vec4(averageValue, 1.0); \n                                } '
        });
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