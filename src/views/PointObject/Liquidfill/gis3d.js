//  水球图 依赖于echarts-liquidfill
import "@/js/XT3dPlugin/PointObject.js"

let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.load3dtiles();
        this.addLiquidfills();
        this.setView();
    },

    //添加水球图
    addLiquidfills() {
        let position = Cesium.Cartesian3.fromDegrees(121.92539469881352, 40.898001855950874, 20.189471420439602);
        let option = {
            series: [{
                type: "liquidFill",
                data: [0.84],
                radius: "90%",
                outline: {
                    show: false
                },
                label: {
                    position: ["50%", "65%"],
                    textStyle: {
                        fontSize: 15,
                        fontFamily: "Lobster Two"
                    }
                },
                itemStyle: {
                    color: "#f86531"
                }
            }]
        };
        let liquidfill = new xt3d.PointObject.Liquidfill(this.viewer, position, option);

        position = Cesium.Cartesian3.fromDegrees(121.9248362944655, 40.89777544363825, 20.07913566471516);
        option = {
            series: [{
                type: "liquidFill",
                data: [0.73],
                radius: "90%",
                outline: {
                    show: false
                },
                label: {
                    position: ["50%", "65%"],
                    textStyle: {
                        fontSize: 15,
                        fontFamily: "Lobster Two"
                    }
                },
                itemStyle: {
                    color: "#007aff"
                }
            }]
        };
        liquidfill = new xt3d.PointObject.Liquidfill(this.viewer, position, option);

        position = Cesium.Cartesian3.fromDegrees(121.92435000541712, 40.897604417589136, 18.60288589545692);
        option = {
            series: [{
                type: "liquidFill",
                data: [0.53],
                radius: "90%",
                outline: {
                    show: false
                },
                label: {
                    position: ["50%", "65%"],
                    textStyle: {
                        fontSize: 15,
                        fontFamily: "Lobster Two"
                    }
                },
                itemStyle: {
                    color: "#ff9501"
                }
            }]
        };
        liquidfill = new xt3d.PointObject.Liquidfill(this.viewer, position, option);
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
            shouldAnimate: false,
            imageryProvider: new Cesium.UrlTemplateImageryProvider({
                url: appConfig.imageryProvider
                // url: "https://a.tiles.mapbox.com/v4/mapbox.satellite/{z}/{x}/{y}.png?access_token=pk.eyJ1IjoibWFyc2dpcyIsImEiOiJja2Fod2xlanIwNjJzMnhvMXBkMnNqcjVpIn0.WnxikCaN2KV_zn9tLZO77A"
            })
        });
    },

    //加载3dtiles数据
    load3dtiles() {
        var tileset = this.viewer.scene.primitives.add(
            new Cesium.Cesium3DTileset({
                url: appConfig.dataServiceBaseUrl + "3dtiles/gongchang/tileset.json",
            })
        );
    },

    //默认视角
    setView() {
        let flyToOpts = {
            destination: {
                x: -2553253.9510935335,
                y: 4097845.4564840123,
                z: 4153806.627827229
            },
            orientation: {
                heading: 5.700776905283515,
                pitch: -0.5287565471564286,
                roll: 6.281065365601895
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