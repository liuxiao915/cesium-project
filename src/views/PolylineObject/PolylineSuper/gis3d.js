//超级线  

import '@/js/XT3dPlugin/XT3dUtils'
import '@/js/XT3dPlugin/PolylineObject'

let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.loadBuilding();
        this.addPolylines1();
        this.addPolylines2();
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

        // 亮度设置
        var stages = this.viewer.scene.postProcessStages;
        this.viewer.scene.brightness = this.viewer.scene.brightness || stages.add(Cesium.PostProcessStageLibrary.createBrightnessStage());
        this.viewer.scene.brightness.enabled = true;
        this.viewer.scene.brightness.uniforms.brightness = 2;
    },

    addPolylines1() {
        let startPoint = [108.06877586700776, 34.63957352424283];

        let endPoint = [108.068740161456, 34.64252395548559];
        let positions = xt3d.Utils.parabola(startPoint, endPoint, 268);
        this.addPolyline1(positions, Cesium.Color.LIME);

        endPoint = [108.0686131998362, 34.63436547491341];
        positions = xt3d.Utils.parabola(startPoint, endPoint, 268);
        this.addPolyline1(positions, Cesium.Color.AQUA);


        endPoint = [108.07299898810169, 34.63427747409825];
        positions = xt3d.Utils.parabola(startPoint, endPoint, 268);
        this.addPolyline1(positions, Cesium.Color.RED);

        endPoint = [108.07256688405496, 34.63994004791921];
        positions = xt3d.Utils.parabola(startPoint, endPoint, 268);
        this.addPolyline1(positions, Cesium.Color.YELLOW);


        endPoint = [108.06316063226006, 34.6397806272969];
        positions = xt3d.Utils.parabola(startPoint, endPoint, 268);
        this.addPolyline1(positions, Cesium.Color.ORANGE);
    },

    addPolylines2() {
        let startPoint = [108.07640114172817, 34.637714562818886];

        let endPoint = [108.07665660400173, 34.635353250219396];
        let positions = xt3d.Utils.parabola(startPoint, endPoint, 268);
        this.addPolyline2(positions.reverse(), Cesium.Color.LIME);

        endPoint = [108.07282363395764, 34.639089599989525];
        positions = xt3d.Utils.parabola(startPoint, endPoint, 268);
        this.addPolyline2(positions.reverse(), Cesium.Color.AQUA, 2);


        endPoint = [108.07738166610908, 34.641128124337435];
        positions = xt3d.Utils.parabola(startPoint, endPoint, 268);
        this.addPolyline2(positions.reverse(), Cesium.Color.RED);

        endPoint = [108.08145786642352, 34.63517759720681];
        positions = xt3d.Utils.parabola(startPoint, endPoint, 268);
        this.addPolyline2(positions.reverse(), Cesium.Color.YELLOW, 2);
    },

    addPolyline1(positions, color) {
        this.viewer.entities.add({
            polyline: {
                positions: positions,
                width: 8,
                material: new xt3d.PolylineObject.PolylineSuperMaterial({
                    color: color,
                    duration: 2000,
                    count: 1,
                    url: "/static/images/polylinematerial/flyline_01.png"
                }),
            }
        })
    },

    addPolyline2(positions, color, count) {
        this.viewer.entities.add({
            polyline: {
                positions: positions,
                width: 15,
                material: new xt3d.PolylineObject.PolylineSuperMaterial({
                    color: color,
                    duration: 2000,
                    count: count || 1,
                    url: "/static/images/polylinematerial/arrow_01.png"
                }),
            }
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
                x: -1630514.6433714125,
                y: 4994252.773347584,
                z: 3606980.767066906
            },
            orientation: {
                heading: 3.640949343622151,
                pitch: -0.7139431302484232,
                roll: 0.000011247440551365173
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