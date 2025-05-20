//弹跳点实例
import "@/js/XT3dPlugin/PointObject.js"

let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.setView();
        this.load3dtiles();
        this.addBounceMarkers();
        this.initEvent();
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
            imageryProvider: new Cesium.UrlTemplateImageryProvider({
                url: appConfig.imageryProvider
            })
        });
    },

    initEvent() {
        new Cesium.ScreenSpaceEventHandler(this.viewer.scene.canvas).setInputAction(e => {
            let pickId = this.viewer.scene.pick(e.position);
            if (pickId.id && pickId.id.bounce) {
                pickId.id.bounce();
            }
        }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
    },

    setView() {
        let flyToOpts = {
            destination: {
                x: -1715409.562837149,
                y: 4993440.195172727,
                z: 3566464.775408765
            },
            orientation: {
                heading: 0.10239989100003832,
                pitch: -0.532365037425917,
                roll: 0.00037077146741548717
            },
            duration: 1
        };
        this.viewer.scene.camera.setView(flyToOpts);
    },

    //初始化BounceMarker
    addBounceMarkers() {
        this.bMarkers = [];
        let position = Cesium.Cartesian3.fromDegrees(108.95850065559718, 34.21944714452281, -1);
        let bMarker = new xt3d.PointObject.BounceMarker(this.viewer, position);
        this.bMarkers.push(bMarker);

        position = Cesium.Cartesian3.fromDegrees(108.95909494633781, 34.219537169430744, -2);
        bMarker = new xt3d.PointObject.BounceMarker(this.viewer, position);
        this.bMarkers.push(bMarker);

        position = Cesium.Cartesian3.fromDegrees(108.95966728565314, 34.219028011091496, -3);
        bMarker = new xt3d.PointObject.BounceMarker(this.viewer, position);
        this.bMarkers.push(bMarker);

        position = Cesium.Cartesian3.fromDegrees(108.95941801151338, 34.21876373222085, -4);
        bMarker = new xt3d.PointObject.BounceMarker(this.viewer, position);
        this.bMarkers.push(bMarker);

        position = Cesium.Cartesian3.fromDegrees(108.95976447924141, 34.219705361971975, -2);
        bMarker = new xt3d.PointObject.BounceMarker(this.viewer, position);
        this.bMarkers.push(bMarker);

        position = Cesium.Cartesian3.fromDegrees(108.9604459582188, 34.219064731198834, -4);
        bMarker = new xt3d.PointObject.BounceMarker(this.viewer, position, {
            image: "static/images/marker/mark3.png",
            bounceHeight: 100, //高度
            increment: 0.05, //增量
        });
        this.bMarkers.push(bMarker);
    },

    //重新加载
    reload() {
        this.bMarkers.forEach(item => {
            item.remove();
        });

        this.addBounceMarkers();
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
                this.setTilesetHeight(1);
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

    destroy() {
        this.viewer.entities.removeAll();
        this.viewer.imageryLayers.removeAll(true);
        this.viewer.destroy();
    },
}
export default cesiumInit;