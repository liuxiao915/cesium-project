//简单点标注渐变
import "@/js/XT3dPlugin/PointObject.js"

let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.load3dtiles();
        this.addPoints();
        this.setView();
    },

    addPoints() {
        let position = Cesium.Cartesian3.fromDegrees(121.92424498806614, 40.89661528946011, 12);
        let p1 = new xt3d.PointObject.GradientLabel(this.viewer, position, "冷却装置");

        position = Cesium.Cartesian3.fromDegrees(121.92435768210461, 40.89759625865303, 18);
        let p2 = new xt3d.PointObject.GradientLabel(this.viewer, position, "发电机");

        position = Cesium.Cartesian3.fromDegrees(121.92543397812894, 40.897983965047615, 19);
        let p3 = new xt3d.PointObject.GradientLabel(this.viewer, position, "过滤室");

        position = Cesium.Cartesian3.fromDegrees(121.92488000957968, 40.89778043856062, 19);
        let p4 = new xt3d.PointObject.GradientLabel(this.viewer, position, "控制设备");

        position = Cesium.Cartesian3.fromDegrees(121.92578073220974, 40.89745074489062, 8);
        let p5 = new xt3d.PointObject.GradientLabel(this.viewer, position, "作业指挥");
    },

    setView() {
        let flyToOpts = {
            destination: {
                x: -2553374.172703172,
                y: 4097726.3906417913,
                z: 4153827.26639926
            },
            orientation: {
                heading: 4.992442359558382,
                pitch: -0.2934865299291718,
                roll: 6.279848754837252
            },
            duration: 1
        };
        this.viewer.scene.camera.setView(flyToOpts);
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
            imageryProvider: new Cesium.UrlTemplateImageryProvider({
                url: appConfig.imageryProvider
                // url: "https://a.tiles.mapbox.com/v4/mapbox.satellite/{z}/{x}/{y}.png?access_token=pk.eyJ1IjoibWFyc2dpcyIsImEiOiJja2Fod2xlanIwNjJzMnhvMXBkMnNqcjVpIn0.WnxikCaN2KV_zn9tLZO77A"
            }),
        });
    },

    //加载3dtiles数据
    load3dtiles() {
        var tileset = this.viewer.scene.primitives.add(
            new Cesium.Cesium3DTileset({
                url: appConfig.dataServiceBaseUrl + "3dtiles/gongchang/tileset.json"
            })
        );
    },

    destroy() {
        this.viewer.entities.removeAll();
        this.viewer.imageryLayers.removeAll(true);
        this.viewer.destroy();
    },
}

export default cesiumInit;