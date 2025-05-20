// 图标点+文字(primitive方式) 
import "@/js/XT3dPlugin/PointObject.js"

let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.addPrimitives();
        this.setView();
    },

    //初始化viewer
    initViewer(el) {
        this.viewer = new Cesium.Viewer(el, {
            infoBox: true,
            selectionIndicator: true,
            navigation: false,
            animation: false,
            timeline: false,
            baseLayerPicker: false,
            geocoder: false,
            homeButton: false,
            sceneModePicker: false,
            navigationHelpButton: false,
            shouldAnimate: true,
            imageryProvider: new Cesium.UrlTemplateImageryProvider({
                url: appConfig.imageryProvider
            }),
        });
        this.viewer.scene.globe.depthTestAgainstTerrain = true;
    },

    //添加数据
    addPrimitives() {
        let primitiveLabelCol = new xt3d.PointObject.PrimitiveLabelCol(this.viewer);
        fetch("static/data/mudi-all.json").then(res => {
            return res.json();
        }).then(res => {
            res.data.forEach(item => {
                const position = Cesium.Cartesian3.fromDegrees(Number(item.lng), Number(item.lat), 0);
                const label = item.text;
                primitiveLabelCol.add(position, label, '/static/images/marker/mark3.png');
            });
        })
    },

    //设置视角
    setView() {
        let flyToOpts = {
            destination: {
                x: -2896592.4002341526,
                y: 6805455.47576909,
                z: 2951507.971335161
            },
            orientation: {
                heading: 6.212023475726037,
                pitch: -1.1010167185227777,
                roll: 6.282976514038227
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