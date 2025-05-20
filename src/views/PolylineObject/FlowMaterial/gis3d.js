// 流动材质应用
import "@/js/XT3dPlugin/PolylineObject.js"

let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.loadData();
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
            shouldAnimate: false,
            // imageryProvider: new Cesium.UrlTemplateImageryProvider({
            //     url: appConfig.imageryProvider
            // })
            imageryProvider: new Cesium.ArcGisMapServerImageryProvider({
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer'
            })
        });

        //是否开启抗锯齿
        this.viewer.scene.fxaa = true;
        this.viewer.scene.postProcessStages.fxaa.enabled = true;
    },

    //加载数据
    loadData() {
        let ds = [
            117.567, 31.8, 8,
            117.667, 31.8, 8
        ]

        ds = [
            117.567, 31.85, 8,
            117.667, 31.85, 8
        ]
        this.viewer.entities.add({
            polylineVolume: {
                positions: Cesium.Cartesian3.fromDegreesArrayHeights(ds),
                shape: [
                    new Cesium.Cartesian2(-200, -200),
                    new Cesium.Cartesian2(100, 200),
                    new Cesium.Cartesian2(200, -200)
                ],
                cornerType: Cesium.CornerType.MITERED,
                material: new xt3d.PolylineObject.PolylineVolumeTrialMaterialProperty({
                    color: Cesium.Color.RED,
                    duration: 5000,
                    count: 5,
                    url: "/static/images/polylinematerial/spriteline2.png"
                }),
            }
        });
        this.viewer.flyTo(this.viewer.entities);
    },

    destroy() {
        this.viewer.entities.removeAll();
        this.viewer.imageryLayers.removeAll(true);
        this.viewer.destroy();
    }
}
export default cesiumInit;