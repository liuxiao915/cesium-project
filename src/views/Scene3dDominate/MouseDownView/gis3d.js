//鼠标按下特效
import "@/js/XT3dPlugin/SceneDominate.js"

let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.setView();
        let mouseDownView = new xt3d.SceneDominate.MouseDownView(this.viewer);
        // mouseDownView.remove();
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
            skyAtmosphere: false, //关闭地球光环
            orderIndependentTranslucency: false,
            terrainProvider: new Cesium.CesiumTerrainProvider({
                url: "http://data.marsgis.cn/terrain",
                requestWaterMask: true,
                requestVertexNormals: true
            }),
            imageryProvider: new Cesium.UrlTemplateImageryProvider({
                url: "https://webst02.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}"
            })
        });
    },

    //设置默认视角
    setView() {
        let flyToOpts = {
            destination: {
                x: -1244121.9426581487,
                y: 5085439.458440664,
                z: 3654926.4730463736
            },
            orientation: {
                heading: 4.788047581496534,
                pitch: -0.4322797689024851,
                roll: 6.27971882399201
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