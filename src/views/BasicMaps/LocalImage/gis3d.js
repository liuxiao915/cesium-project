let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.setView();
    },

    //初始化viewer
    initViewer(el) {
        this.viewer = new Cesium.Viewer(el, {
            infoBox: false,
            selectionIndicator: false,
            navigation: false,
            animation: false,
            shouldAnimate: false,
            timeline: false,
            baseLayerPicker: false,
            geocoder: false,
            homeButton: false,
            sceneModePicker: false,
            navigationHelpButton: false,
            imageryProvider: new Cesium.SingleTileImageryProvider({
                url: "static/images/earth/earth_3.jpg",
            })
        });

        let imageryProvider = new Cesium.UrlTemplateImageryProvider({
            url: appConfig.dataServiceBaseUrl + "localimg/{z}/{x}/{y}.png",
            tilingScheme: new Cesium.WebMercatorTilingScheme(),
        })
        this.viewer.imageryLayers.addImageryProvider(imageryProvider);
    },

    //设置默认视角
    setView() {
        this.viewer.scene.camera.flyTo({
            destination: {
                x: -2273247.8678769637,
                y: 5029734.587527585,
                z: 3238610.2053784747
            },
            orientation: {
                heading: 6.19442803352172,
                pitch: -1.305600862647052,
                roll: 6.28218045437843
            }
        });
    },


    destroy() {
        this.viewer.entities.removeAll();
        this.viewer.imageryLayers.removeAll(true);
        this.viewer.destroy();
    },
}
export default cesiumInit;