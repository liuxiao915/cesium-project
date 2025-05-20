//测试  
import '@/js/XT3dPlugin/VideoPlugin'

let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.loadBuilding();
        this.addVideo();
        this.setView();
    },

    //初始化viewer
    initViewer(el) {
        let imageryProvider =
            new Cesium.UrlTemplateImageryProvider({
                url: "https://api.mapbox.com/styles/v1/marsgis/cki0a0ire3jvh19r92vwfau1e/tiles/512/{z}/{x}/{y}@2x?access_token=pk.eyJ1IjoibWFyc2dpcyIsImEiOiJja2Fod2xlanIwNjJzMnhvMXBkMnNqcjVpIn0.WnxikCaN2KV_zn9tLZO77A"
            })
        imageryProvider.defaultBrightness = 0.1;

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
            imageryProvider: imageryProvider
        });

        this.viewer.scene.fxaa = true;
        this.viewer.scene.postProcessStages.fxaa.enabled = true;
    },

    addVideo() {
        let position = Cesium.Cartesian3.fromDegrees(108.06887394829904, 34.63961327063534, 36);
        this.viewer.entities.add({
            position: position,
            point: {
                pixelSize: 10,
                color: Cesium.Color.YELLOW
            }
        })


        this.videoPlane = new xt3d.VideoPlugin.VideoPlane(this.viewer, position, {
            videoElement: document.getElementById("video"),
            rotation: {
                heading: 183,
                pitch: 72,
                roll: 0
            },
            near: 20,
            far: 240, //距离
            fov: 29, //张角
            aspectRatio: 1,
            stRotation: 301,
            debugFrustum: true //是否显示投影线
        })
    },

    loadBuilding() {
        this.viewer.entities.add({
            position: Cesium.Cartesian3.fromDegrees(108.07312, 34.63856, 10),
            model: {
                uri: appConfig.dataServiceBaseUrl + "gltf/building.gltf",
                colorBlendMode: Cesium.ColorBlendMode.HIGHLIGHT,
                color: Cesium.Color.WHITE,
                scale: 1,
            }
        })
    },

    //设置视角
    setView() {
        let flyToOpts = {
            destination: {
                x: -1629090.923831046,
                y: 4994591.221055471,
                z: 3605273.2602707683
            },
            orientation: {
                heading: 1.6180585070348936,
                pitch: -0.6145180260926537,
                roll: 6.283185036160998
            },
            duration: 3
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