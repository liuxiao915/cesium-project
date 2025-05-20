// 淹没分析
import "@/js/XT3dPlugin/WaterPlugin.js"

let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.setView();
        this.initFloodAnalysis();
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
                url: appConfig.dataServiceBaseUrl + "localter",
                requestWaterMask: true,
                requestVertexNormals: true
            }),
            imageryProvider: new Cesium.UrlTemplateImageryProvider({
                url: "https://webst02.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}"
            })
        });
        this.viewer.scene.globe.depthTestAgainstTerrain = true; //默认为false 
    },

    initFloodAnalysis() {
        let ps = [
            { x: -1208904.4948378925, y: 5087786.643569729, z: 3645099.438981848 },
            { x: -1213974.433907447, y: 5086491.813731489, z: 3644903.6954907263 },
            { x: -1214440.6903185616, y: 5084044.615386633, z: 3649546.881213718 },
            { x: -1209084.151379822, y: 5084835.208335386, z: 3649896.04975294 }
        ];

        let color = Cesium.Color.fromCssColorString("#007FFF").withAlpha(0.3);
        this.floodAnalysis = new xt3d.WaterPlugin.FloodAnalysis(this.viewer, ps, {
            color: color, //颜色
            minHeight: 2900, //最大值
            maxHeight: 3900, //最小值
            speed: 100 //速度
        });
    },

    setView() {
        let flyToOpts = {
            destination: {
                x: -1219553.1426580662,
                y: 5088879.774137929,
                z: 3650395.3915013713
            },
            orientation: {
                heading: 4.822504848967739,
                pitch: -0.785644703783916,
                roll: 6.279535082818018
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