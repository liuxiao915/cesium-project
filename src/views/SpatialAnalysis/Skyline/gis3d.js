//天际线
import Skyline from '@/js/SpatialAnalysis/Skyline'

let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.load3dtiles();
        this.setView1();

        let skyline = new Skyline(this.viewer);
        // skyline.remove();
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
            homeButton: true,
            sceneModePicker: false,
            navigationHelpButton: false,
            shouldAnimate: true,
            terrainProvider: new Cesium.CesiumTerrainProvider({
                url: "http://data.marsgis.cn/terrain",
                requestWaterMask: true,
                requestVertexNormals: true
            }),

            imageryProvider: new Cesium.UrlTemplateImageryProvider({
                url: appConfig.imageryProvider
                // url: "https://a.tiles.mapbox.com/v4/mapbox.satellite/{z}/{x}/{y}.png?access_token=pk.eyJ1IjoibWFyc2dpcyIsImEiOiJja2Fod2xlanIwNjJzMnhvMXBkMnNqcjVpIn0.WnxikCaN2KV_zn9tLZO77A"
            })
        });
        this.viewer.scene.globe.depthTestAgainstTerrain = true

    },

    //加载三维模型
    load3dtiles() {
        var tileset = this.viewer.scene.primitives.add(
            new Cesium.Cesium3DTileset({
                url: "http://earthsdk.com/v/last/Apps/assets/dayanta/tileset.json"
            })
        );
    },

    setView1() {
        let flyToOpts = {
            destination: {
                x: -1715260.9708456888,
                y: 4993445.640702364,
                z: 3567073.8897858607
            },
            orientation: {
                heading: 2.565266199040367,
                pitch: -0.06226465027776573,
                roll: 0.0017030848042018931
            },
            duration: 2
        };
        this.viewer.scene.camera.flyTo(flyToOpts);
    },

    setView2() {
        let flyToOpts = {
            destination: {
                x: -1731516.952556005,
                y: 5000554.064862779,
                z: 3551686.190718555
            },
            orientation: {
                heading: 3.17212723570733,
                pitch: 0.011782999947999029,
                roll: 6.283090262017353
            },
            duration: 2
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