let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.setView();
    },

    //初始化viewer
    initViewer(el) {
        let imageryProvider = new Cesium.UrlTemplateImageryProvider({
            url: 'https://webrd03.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=7&x={x}&y={y}&z={z}'
        });
        this.viewer = new Cesium.Viewer(el, {
            infoBox: false,
            selectionIndicator: false,
            navigation: false,
            animation: true,
            timeline: false,
            baseLayerPicker: false,
            geocoder: false,
            homeButton: false,
            sceneModePicker: false,
            navigationHelpButton: false,
            shouldAnimate: true,
            imageryProvider: imageryProvider
        });
        this.viewer.animation.container.style.visibility = 'hidden'; // 不显示动画控件 
        this.baseLayer = this.viewer.imageryLayers.get(0);
    },

    setView() {
        let flyToOpts = {
            destination: {
                x: -1234238.2731085536,
                y: 5017976.951284946,
                z: 3736561.3310439447
            },
            orientation: {
                heading: 0.03750236711900712,
                pitch: -1.3903850542685938,
                roll: 0.0012991953125274236
            },
            duration: 1
        };
        this.viewer.scene.camera.flyTo(flyToOpts);
    },

    destroy() {
        this.viewer.entities.removeAll();
        this.viewer.imageryLayers.removeAll(true);
        this.viewer.destroy();
    },
}
export default cesiumInit;