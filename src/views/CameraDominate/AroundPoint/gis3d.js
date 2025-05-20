//四周旋转 
import "@/js/XT3dPlugin/CameraDominate.js"

let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.setView();

        this.aroundPoint = new xt3d.CameraDominate.AroundPoint(this.viewer);
        this.aroundPoint.activate(); //开始旋转
        //this.aroundPoint.deactivate();//停止旋转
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
            shouldAnimate: true,
            // imageryProvider: new Cesium.UrlTemplateImageryProvider({
            //     url: appConfig.imageryProvider
            // }),
            imageryProvider: new Cesium.ArcGisMapServerImageryProvider({
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer'
            }),
            terrainProvider: new Cesium.CesiumTerrainProvider({ //使用火星科技地形 因为cesium自带的经常加载不了 经纬度拾取是错误的 可能是坐标系的原因
                url: "http://data.marsgis.cn/terrain",
                requestVertexNormals: true
            }),
        });
        this.viewer.scene.globe.depthTestAgainstTerrain = true; //默认为false 
    },

    //设置视角
    setView() {
        let flyToOpts = {
            destination: {
                x: -1746996.9997330643,
                y: 5104935.91876777,
                z: 3392340.4742854815
            },
            orientation: {
                heading: 4.839383987603158,
                pitch: -0.37905533365248845,
                roll: 6.283185307179586
            },
        };
        this.viewer.scene.camera.setView(flyToOpts);
    },

    destroy() {
        this.aroundPoint.deactivate();
        this.viewer.entities.removeAll();
        this.viewer.imageryLayers.removeAll(true);
        this.viewer.destroy();
    },
}
export default cesiumInit;