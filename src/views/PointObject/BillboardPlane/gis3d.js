//  Billboard文字动画 
import "@/js/XT3dPlugin/PointObject.js"

let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.load3dtiles();
        this.addBillboards();
        this.setView();
    },

    addBillboards() {
        let position = Cesium.Cartesian3.fromDegrees(121.92424498806614, 40.89661528946011, 12);
        let p1 = new xt3d.PointObject.BillboardPlane(this.viewer, position);

        position = Cesium.Cartesian3.fromDegrees(121.92435768210461, 40.89759625865303, 18);
        let p2 = new xt3d.PointObject.BillboardPlane(this.viewer, position);



        position = Cesium.Cartesian3.fromDegrees(121.92543397812894, 40.897983965047615, 19);
        let p3 = new xt3d.PointObject.BillboardPlane(this.viewer, position);
        let max = 100;
        let min = 1;
        setInterval(() => {
            p1.updateText(Math.floor(Math.random() * (max - min)) + min);
            p2.updateText(Math.floor(Math.random() * (max - min)) + min);
            p3.updateText(Math.floor(Math.random() * (max - min)) + min);
        }, 1000);
    },

    setView() {
        let flyToOpts = {
            destination: {
                x: -2553393.6419166615,
                y: 4097867.5398520203,
                z: 4153816.106705832
            },
            orientation: {
                heading: 5.402228688436439,
                pitch: -0.5918797601825894,
                roll: 6.280092867887838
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
            })
        });
    },



    //加载3dtiles数据
    load3dtiles() {
        var tileset = this.viewer.scene.primitives.add(
            new Cesium.Cesium3DTileset({
                url: appConfig.dataServiceBaseUrl + "3dtiles/gongchang/tileset.json",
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