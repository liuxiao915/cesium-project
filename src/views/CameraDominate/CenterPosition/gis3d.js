// 场景中心点
import "@/js/XT3dPlugin/CameraDominate.js"

let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.setView();
        this.sceneCenterPosition = new xt3d.CameraDominate.CenterPosition(this.viewer);
        this.addWalkMan();
    },

    //初始化viewer
    initViewer(el) {
        this.viewer = new Cesium.Viewer(el, {
            infoBox: false,
            selectionIndicator: false,
            navigation: false,
            animation: false,
            shouldAnimate: true,
            timeline: false,
            baseLayerPicker: false,
            geocoder: false,
            homeButton: false,
            sceneModePicker: false,
            navigationHelpButton: false,
            imageryProvider: new Cesium.UrlTemplateImageryProvider({
                url: appConfig.imageryProvider
                // url: "https://a.tiles.mapbox.com/v4/mapbox.satellite/{z}/{x}/{y}.png?access_token=pk.eyJ1IjoibWFyc2dpcyIsImEiOiJja2Fod2xlanIwNjJzMnhvMXBkMnNqcjVpIn0.WnxikCaN2KV_zn9tLZO77A"
            })
        });

    },

    addWalkMan() {
        this.viewer.entities.add({
            position: new Cesium.CallbackProperty(e => {
                return this.sceneCenterPosition.getValue();
            }, false),
            model: {
                uri: "static/gltf/man/walk.gltf",
                scale: 10
            },
            ellipse: {
                semiMajorAxis: 10,
                semiMinorAxis: 10,
                material: Cesium.Color.YELLOW.withAlpha(0.2)
            }
        })
    },

    //设置初始视角
    setView() {
        let flyToOpts = {
            destination: {
                x: -1715605.0327672798,
                y: 4994004.816486211,
                z: 3566310.326093384
            },
            orientation: {
                heading: 0.03857198224516534,
                pitch: -0.6815549249886712,
                roll: 0.0001552838405389778
            },
            duration: 1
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