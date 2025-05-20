// 卷帘对比
import "@/js/XT3dPlugin/SceneControl.js"
// import ImageLayerSplit from "./s"
let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.setView();
        this.addSplitLayer();
    },

    //初始化viewer
    initViewer(el) {
        this.viewer = new Cesium.Viewer(el, {
            infoBox: false,
            selectionIndicator: false,
            navigation: false,
            animation: true,
            timeline: false,
            baseLayerPicker: false,
            geocoder: false,
            homeButton: false,
            sceneModePicker: false,
            navigationHelpButton: false,
            shouldAnimate: true,
            imageryProvider: new Cesium.ArcGisMapServerImageryProvider({
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer'
            })
        });
        this.viewer.animation.container.style.visibility = 'hidden'; // 不显示动画控件   
    },

    addSplitLayer() {
        this.removeSplitLayer();
        let splitLayer = new Cesium.UrlTemplateImageryProvider({
            url: "https://api.mapbox.com/styles/v1/marsgis/cki0a0ire3jvh19r92vwfau1e/tiles/512/{z}/{x}/{y}@2x?access_token=pk.eyJ1IjoibWFyc2dpcyIsImEiOiJja2Fod2xlanIwNjJzMnhvMXBkMnNqcjVpIn0.WnxikCaN2KV_zn9tLZO77A"
        });
        this.splitControl = new xt3d.SceneControl.ImageLayerSplit(this.viewer, splitLayer, Cesium.ImagerySplitDirection.LEFT);
    },

    removeSplitLayer() {
        if (this.splitControl) {
            this.splitControl.destroy();
            this.splitControl = undefined;
        }
    },

    //设置默认视角
    setView() {
        let flyToOpts = {
            destination: {
                x: -1812312.2307565315,
                y: 6860441.04304046,
                z: 4262624.416201394
            },
            orientation: {
                heading: 6.2831853071795845,
                pitch: -1.568507451144344,
                roll: 0
            }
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