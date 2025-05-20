//动态河流
import "@/js/XT3dPlugin/WaterPlugin.js"

let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.addRiver();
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
            terrainProvider: new Cesium.CesiumTerrainProvider({
                url: "http://data.marsgis.cn/terrain",
                requestWaterMask: true,
                requestVertexNormals: true
            }),
            imageryProvider: new Cesium.ArcGisMapServerImageryProvider({
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer'
            })
        });

        this.viewer.scene.globe.depthTestAgainstTerrain = true; //默认为false  
    },

    addRiver() {
        let positions = [
            [115.906607, 30.441582, 555.9],
            [115.899964, 30.438543, 467.3],
            [115.893105, 30.440714, 374.6],
            [115.88362, 30.443924, 340.7],
            [115.873948, 30.444827, 299],
            [115.864003, 30.442111, 292.2],
            [115.850741, 30.438108, 189.9]
        ];

        let ps = [];
        positions.forEach(item => {
            ps.push(Cesium.Cartesian3.fromDegrees(item[0], item[1], item[2]))
        })

        let dynamicRiver = new xt3d.WaterPlugin.DynamicRiver(this.viewer, ps, {
            image: "/static/images/polygon/movingRiver.png",
            width: 280,
            height: 5,
            speed: 10
        });

        // dynamicRiver.remove();
    },

    //设置视角
    setView() {
        this.viewer.scene.camera.flyTo({
            duration: 1,
            destination: {
                x: -2402502.848251321,
                y: 4955381.498560067,
                z: 3211992.935983484
            },
            orientation: {
                heading: 0.4081108078314166,
                pitch: -0.7656151766405173,
                roll: 0.00161583345824301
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