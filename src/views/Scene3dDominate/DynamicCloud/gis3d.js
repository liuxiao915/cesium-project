//云层
import "@/js/XT3dPlugin/SceneDominate.js"

let cesiumInit = {
    init(el) {
        this.initViewer(el);

        let dynamicCloud = new xt3d.SceneDominate.DynamicCloud(this.viewer, {
            imgUrl: "/static/images/earth/earth_cloud.png",
            duration: 100000,
            height: 8000
        });

        // dynamicCloud.remove();
    },

    //初始化viewer
    initViewer(el) {
        this.viewer = new Cesium.Viewer(el, {
            infoBox: false,
            selectionIndicator: false,
            navigation: false,
            animation: false,
            timeline: false,
            baseLayerPicker: false,
            geocoder: false,
            homeButton: false,
            sceneModePicker: false,
            navigationHelpButton: false,
            shouldAnimate: true,
            imageryProvider: new Cesium.UrlTemplateImageryProvider({
                url: appConfig.imageryProvider
            })
        });
        this.viewer.scene.globe.depthTestAgainstTerrain = true; //默认为false  
        //是否开启抗锯齿
        this.viewer.scene.fxaa = true;
        this.viewer.scene.postProcessStages.fxaa.enabled = true;


        // this.viewer.entities.add({
        //     rectangle: {
        //         coordinates: Cesium.Rectangle.fromDegrees(-180.0, -90.0, 180.0, 90.0),
        //         material: new Cesium.CloudMaterialProperty(Cesium.Color.WHITE.withAlpha(0.8), 100000), // Cesium.Color.RED.withAlpha(0.2),
        //         height: 6000,
        //         distanceDisplayCondition: new Cesium.DistanceDisplayCondition(3000000, 100000000)
        //     }
        // });
    },


    setView() {
        let flyToOpts = {
            destination: {
                x: -1563604.1538326172,
                y: 5339284.777234141,
                z: 3124686.571583323
            },
            orientation: {
                heading: 1.3946862718235566,
                pitch: -0.6663081682589098,
                roll: 0.003599398222597472
            },
            duration: 1
        };
        this.viewer.scene.camera.setView(flyToOpts);
    },

    destroy() {
        this.viewer.entities.removeAll();
        this.viewer.imageryLayers.removeAll(true);
        this.viewer.destroy();
    },
}
export default cesiumInit;