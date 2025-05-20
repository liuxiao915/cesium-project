//百度地图
import "@/js/XT3dPlugin/ImageProvider"

let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.load3dtiles();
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
            imageryProvider: new xt3d.ImageProvider.BaiduMapImageryProvider({ viewer: this.viewer, layer: "vec", toWGS84: true })
        });
    },

    //改变底图
    changeBaseMap(layer) {
        this.viewer.imageryLayers.removeAll(true); //删除所有底图
        let imageProvider = new xt3d.ImageProvider.BaiduMapImageryProvider({ viewer: this.viewer, layer: layer, toWGS84: true })
        this.viewer.imageryLayers.addImageryProvider(imageProvider);
    },

    load3dtiles() {
        let tileset = this.viewer.scene.primitives.add(
            new Cesium.Cesium3DTileset({
                url: "http://earthsdk.com/v/last/Apps/assets/dayanta/tileset.json",
            })
        );

        tileset.readyPromise
            .then(tileset => {
                this.setTilesetHeight(tileset);
            })
            .otherwise(function(error) {
                console.log(error);
            });
    },

    //调整3dtiles的高度位置
    setTilesetHeight(tileset) {
        let cartographic = Cesium.Cartographic.fromCartesian(
            tileset.boundingSphere.center
        );
        let surface = Cesium.Cartesian3.fromRadians(
            cartographic.longitude,
            cartographic.latitude,
            cartographic.height
        );
        let offset = Cesium.Cartesian3.fromRadians(
            cartographic.longitude,
            cartographic.latitude, 20
        );
        let translation = Cesium.Cartesian3.subtract(
            offset,
            surface,
            new Cesium.Cartesian3()
        );
        tileset.modelMatrix = Cesium.Matrix4.fromTranslation(translation);
    },

    //设置视角
    setView() {
        let flyToOpts = {
            destination: {
                x: -1715641.1377263665,
                y: 4994090.311486592,
                z: 3566670.405770498
            },
            orientation: {
                heading: 0.052307886648156554,
                pitch: -1.06234740194515,
                roll: 0.000026457759854103813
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