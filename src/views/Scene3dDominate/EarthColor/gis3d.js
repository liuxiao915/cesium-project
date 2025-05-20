//纯色地球  
let cesiumInit = {
    init(el) {
        this.initViewer(el);

        //可用颜色
        this.colors = [
            Cesium.Color.WHITE,
            Cesium.Color.AQUA,
            Cesium.Color.CORNFLOWERBLUE,
            Cesium.Color.YELLOW,
            Cesium.Color.LIME,
        ];
        this.colorIndex = 0;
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
        });

        this.viewer.imageryLayers.removeAll(true); //删除所有底图 
        this.viewer.scene.globe.baseColor = Cesium.Color.fromCssColorString("#001B47");
    },

    //换个颜色
    changeColor() {
        this.colorIndex++;
        if (this.colorIndex > this.colors.length - 1) this.colorIndex = 0;
        this.viewer.scene.globe.baseColor = this.colors[this.colorIndex];
    },

    //随机颜色
    randomColor() {
        this.viewer.scene.globe.baseColor = Cesium.Color.fromRandom();
    },

    destroy() {
        this.viewer.entities.removeAll();
        this.viewer.imageryLayers.removeAll(true);
        this.viewer.destroy();
    },
}

export default cesiumInit;