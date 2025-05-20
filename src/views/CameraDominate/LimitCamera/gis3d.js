//限定视角范围 
import "@/js/XT3dPlugin/CameraDominate.js"

let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.setView();

        let position = Cesium.Cartesian3.fromDegrees(108, 25, 0); //中心点位置 
        this.cameraLimit = new xt3d.CameraDominate.CameraLimit(this.viewer, position, {
            radius: 2000,
            debugExtent: true
        });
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
            imageryProvider: new Cesium.ArcGisMapServerImageryProvider({
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer'
            })
        });
        this.viewer.scene.globe.depthTestAgainstTerrain = true;
    },

    //设置视角
    setView() {
        this.defaultView = {
            destination: {
                x: -1786421.197370212,
                y: 5501661.313181829,
                z: 2680487.898044998
            },
            orientation: {
                heading: 2.374363218526797,
                pitch: -0.47583562533664026,
                roll: 0.0020031393509505335
            },
            duration: 1
        };
        this.viewer.scene.camera.setView(this.defaultView);
    },

    destroy() {
        this.viewer.entities.removeAll();
        this.viewer.imageryLayers.removeAll(true);
        this.viewer.destroy();
    },
}
export default cesiumInit;