//浮动点实例
import "@/js/XT3dPlugin/PointObject.js"

let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.load3dtiles();
        this.setView();
        this.addFloatMarkers();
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
            imageryProvider: new Cesium.ArcGisMapServerImageryProvider({
                url: 'http://map.geoq.cn/arcgis/rest/services/ChinaOnlineStreetPurplishBlue/MapServer'
            })
        });
        //是否开启抗锯齿
        this.viewer.scene.fxaa = true;
        this.viewer.scene.postProcessStages.fxaa.enabled = true;

    },

    //初始化FloatMarker
    addFloatMarkers() {
        this.fMarkers = [];
        let position = Cesium.Cartesian3.fromDegrees(108.95850065559718, 34.21944714452281, 15);
        let fMarker = new xt3d.PointObject.FloatMarker(this.viewer, position);
        this.fMarkers.push(fMarker);

        position = Cesium.Cartesian3.fromDegrees(108.95909494633781, 34.219537169430744, 15);
        fMarker = new xt3d.PointObject.FloatMarker(this.viewer, position);
        this.fMarkers.push(fMarker);

        position = Cesium.Cartesian3.fromDegrees(108.95966728565314, 34.219028011091496, 15);
        fMarker = new xt3d.PointObject.FloatMarker(this.viewer, position);
        this.fMarkers.push(fMarker);

        position = Cesium.Cartesian3.fromDegrees(108.95941801151338, 34.21876373222085, 15);
        fMarker = new xt3d.PointObject.FloatMarker(this.viewer, position);
        this.fMarkers.push(fMarker);

        position = Cesium.Cartesian3.fromDegrees(108.95976447924141, 34.219705361971975, 15);
        fMarker = new xt3d.PointObject.FloatMarker(this.viewer, position);
        this.fMarkers.push(fMarker);

        position = Cesium.Cartesian3.fromDegrees(108.9604459582188, 34.219064731198834, 15);
        fMarker = new xt3d.PointObject.FloatMarker(this.viewer, position);
        this.fMarkers.push(fMarker);
    },

    //加载三维模型
    load3dtiles() {
        var tileset = this.viewer.scene.primitives.add(
            new Cesium.Cesium3DTileset({
                url: "http://earthsdk.com/v/last/Apps/assets/dayanta/tileset.json"
            })
        );

        tileset.readyPromise
            .then(tileset => {
                this.tileset = tileset;
                this.setTilesetHeight(20);
            })
            .otherwise(function(error) {
                console.log(error);
            });
    },

    //设置模型高度 否则飘在空中
    setTilesetHeight(height) {
        var cartographic = Cesium.Cartographic.fromCartesian(
            this.tileset.boundingSphere.center
        );
        var surface = Cesium.Cartesian3.fromRadians(
            cartographic.longitude,
            cartographic.latitude,
            cartographic.height
        );
        var offset = Cesium.Cartesian3.fromRadians(
            cartographic.longitude,
            cartographic.latitude, height
        );
        var translation = Cesium.Cartesian3.subtract(
            offset,
            surface,
            new Cesium.Cartesian3()
        );
        this.tileset.modelMatrix = Cesium.Matrix4.fromTranslation(translation);
    },


    setView() {
        let flyToOpts = {
            destination: {
                x: -1715488.629630625,
                y: 4993401.336087519,
                z: 3566444.367892081
            },
            orientation: {
                heading: 6.0670220338065795,
                pitch: -0.4462883152360564,
                roll: 6.282442495722684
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