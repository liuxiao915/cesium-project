import createEdgeStage from "./createEdgeStage";

export default class {
    constructor(viewer, options) {
        this.viewer = viewer;
        this.viewer.postProcessStages.fxaa.enabled = true;
        this.viewer.scene.globe.depthTestAgainstTerrain = true;
        this.init();
    }

    init() {
        this.stages = [];
        let edgeStage = createEdgeStage();

        edgeStage.visibleEdgeColor = Cesium.Color.fromCssColorString('#FFFF00');
        edgeStage.hiddenEdgeColor = Cesium.Color.fromCssColorString("#FFFF00");
        edgeStage.selected = [];
        edgeStage.enabled = false;
        this.viewer.postProcessStages.add(edgeStage);
        this.stages.push(edgeStage);

        let cesiumStage = Cesium.PostProcessStageLibrary.createSilhouetteStage();
        cesiumStage.enabled = false;
        this.viewer.postProcessStages.add(cesiumStage);
        this.stages.push(cesiumStage);

        this.handler = new Cesium.ScreenSpaceEventHandler(this.viewer.scene.canvas);
        this.handler.setInputAction((e) => {
            let mousePosition = e.position;
            let picked = this.viewer.scene.pick(mousePosition)

            edgeStage.selected = []
            edgeStage.enabled = false

            if (picked && picked.primitive) {

                let primitive = picked.primitive
                let pickIds = primitive._pickIds;
                let pickId = picked.pickId;

                if (!pickId && !pickIds && picked.content) {
                    pickIds = picked.content._model._pickIds;
                }

                if (!pickId) {
                    if (picked.id) {
                        pickId = pickIds.find(pickId => {
                            return pickId.object == picked;
                        })
                    } else if (pickIds) {
                        pickId = pickIds[0]
                    }
                }

                if (pickId) {
                    let pickObject = {
                        pickId: pickId
                    }
                    edgeStage.selected = [pickObject]
                    cesiumStage.selected = [pickObject]
                    edgeStage.enabled = !cesiumStage.enabled
                } else {
                    console.log('未找到pickId')
                }
            }

        }, Cesium.ScreenSpaceEventType.LEFT_CLICK)
    }

    remove() {
        if (this.handler) {
            this.handler.removeInputAction(Cesium.ScreenSpaceEventType.LEFT_CLICK);
            this.handler.destroy();
            this.handler = undefined;

            this.stages.forEach(item => {
                this.viewer.postProcessStages.remove(item);
            });
            this.stages = [];
        }
    }
}