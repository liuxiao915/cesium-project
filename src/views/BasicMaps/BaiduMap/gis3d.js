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
            imageryProvider: new xt3d.ImageProvider.BaiduMapImageryProvider({ viewer: this.viewer, layer: "vec" })
        });
    },

    //改变底图
    changeBaseMap(layer) {
        this.viewer.imageryLayers.removeAll(true); //删除所有底图
        let imageProvider = new xt3d.ImageProvider.BaiduMapImageryProvider({ viewer: this.viewer, layer: layer })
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
                x: -1715841.3831016577,
                y: 4994577.197159691,
                z: 3567197.3508283896
            },
            orientation: {
                heading: 0.0017152397352511173,
                pitch: -1.3684829958213167,
                roll: 0.00001633010703372406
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