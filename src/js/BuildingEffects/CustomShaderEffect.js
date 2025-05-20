export default class CustomShaderEffect {
    constructor(viewer, tileset, style) {
        this.viewer = viewer;
        this.tileset = tileset;
        this.clickHighlight = style.clickHighlight;
        this.color = style.color || '0.2, 0.5, 1.0, 1.0'; //rgba(244,244,233,0.2)
        this.glowRange = style.glowRange;
        this.glowRangeHeight = style.glowRangeHeight || '100.0'; //光环高度
        this.shader = style.shader || this.getShader();
        this.selctedFeature = {};
        this.addEvent();
    }

    addEvent() {
        this.tileset.tileVisible.addEventListener(this.tileVisibleEventHandler, this);
        this.handler = new Cesium.ScreenSpaceEventHandler(this.viewer.scene.canvas);
        this.handler.setInputAction(
            e => {
                if (!this.clickHighlight) return;
                let pickedFeature = this.viewer.scene.pick(e.position);
                if (this.selctedFeature.feature) {
                    this.selctedFeature.feature.color = this.selctedFeature.color;
                    this.selctedFeature.feature = undefined;
                }

                if (pickedFeature) {
                    this.selctedFeature.feature = pickedFeature;
                    this.selctedFeature.color = pickedFeature.color;
                    this.selctedFeature.feature.color = Cesium.Color.YELLOW; //Cesium.Color.LIME;
                }
            },
            Cesium.ScreenSpaceEventType.LEFT_CLICK);
    }

    tileVisibleEventHandler(tile) {
        let content = tile.content;
        let featuresLength = content.featuresLength;
        for (let i = 0; i < featuresLength; i += 2) {
            let feature = content.getFeature(i)
            let model = feature.content._model

            if (model && model._sourcePrograms && model._rendererResources) {
                Object.keys(model._sourcePrograms).forEach(key => {
                    let program = model._sourcePrograms[key]
                    if (!this.originalShader) this.originalShader = model._rendererResources.sourceShaders[program.fragmentShader];
                    model._rendererResources.sourceShaders[program.fragmentShader] = this.shader;
                })
                model._shouldRegenerateShaders = true
            }
        }
    }

    updateStyle(style) {
        this.clickHighlight = style.clickHighlight;
        this.color = style.color || '0.2, 0.5, 1.0, 1.0'; //rgba(244,244,233,0.2)
        this.glowRange = style.glowRange;
        this.glowRangeHeight = style.glowRangeHeight || '100.0'; //光环高度
        this.shader = style.shader || this.getShader();
    }

    getShader() {
        if (this.glowRange) {
            return `varying vec3 v_positionEC;
            void main(void){
            vec4 position = czm_inverseModelView * vec4(v_positionEC,1); // 位置
            float glowRange =${this.glowRangeHeight}; // 光环的移动范围(高度)
            gl_FragColor = vec4(${this.color}); // 颜色
            gl_FragColor *= vec4(vec3(position.z / 100.0), 1.0); // 渐变
            // 动态光环
            float time = fract(czm_frameNumber / 360.0);
            time = abs(time - 0.5) * 2.0;
            float diff = step(0.005, abs( clamp(position.z / glowRange, 0.0, 1.0) - time));
            gl_FragColor.rgb += gl_FragColor.rgb * (1.0 - diff);
        }
       `
        } else {
            return `varying vec3 v_positionEC;
            void main(void){
                vec4 position = czm_inverseModelView * vec4(v_positionEC,1); // 位置 
                gl_FragColor = vec4(${this.color}); // 颜色
                gl_FragColor *= vec4(vec3(position.z / 100.0), 1.0); // 渐变  
            }
           `
        }
    }

    remove() {
        this.shader = this.originalShader;
        this.viewer.scene.requestRender();
        if (this.selctedFeature.feature) {
            this.selctedFeature.feature.color = this.selctedFeature.color;
            this.selctedFeature.feature = undefined;
        }
        // this.tileset.tileVisible.removeEventListener(this.tileVisibleEventHandler, this);
        this.handler.destroy();
    }
}