import "@/js/XT3dPlugin/PolylineObject.js"
let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.loadLinesData();
        this.setView();
    },

    //初始化viewer
    initViewer(el) {
        let singleTileImageryProvider = new Cesium.SingleTileImageryProvider({
            url: "/static/images/earth/earth_4.jpg",
        });
        singleTileImageryProvider.defaultBrightness = 0.01;
        this.viewer = new Cesium.Viewer("cesium-container", {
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
            imageryProvider: singleTileImageryProvider
        });

        //是否开启抗锯齿
        this.viewer.scene.fxaa = true;
        this.viewer.scene.postProcessStages.fxaa.enabled = true;

    },

    //加载数据
    loadLinesData() {
        let url = 'http://earthsdk.com/v/last/Apps/assets/odlines/lines-bus.json';
        Cesium.Resource.fetchJson(url).then((data) => {
            var busLines = [];
            data.map(function(busLine, idx) {
                var prevPt;
                var points = [];
                for (var i = 0; i < busLine.length; i += 2) {
                    var pt = [busLine[i], busLine[i + 1]];
                    if (i > 0) {
                        pt = [
                            prevPt[0] + pt[0],
                            prevPt[1] + pt[1]
                        ];
                    }
                    prevPt = pt;

                    var longitude = pt[0] / 1e4;
                    var latitude = pt[1] / 1e4;
                    // points.push([longitude, latitude]);
                    points.push(longitude);
                    points.push(latitude);
                }

                busLines.push({
                    positions: points,
                    color: new Cesium.Color(Math.random() * 0.5 + 0.5, Math.random() * 0.8 + 0.2, 0.0, 1.0),
                    width: 2.0,
                });
            });
            this.addLineDatas(busLines);
        });
    },

    //添加到场景
    addLineDatas(busLines) {
        let scene = this.viewer.scene;
        let color;

        busLines.forEach(line => {
            color = new Cesium.Color(Math.random() * 0.5 + 0.5, Math.random() * 0.8 + 0.2, 0.0, 1.0);
            var primitive = new Cesium.Primitive({
                geometryInstances: new Cesium.GeometryInstance({
                    geometry: new Cesium.PolylineGeometry({
                        positions: Cesium.Cartesian3.fromDegreesArray(line.positions),
                        width: 2.0,
                    }),
                }),
                appearance: new xt3d.PolylineObject.PolylinODPrimitiveAppearance(color)
            });
            scene.primitives.add(primitive);
        })
    },

    //设置默认视角
    setView() {
        this.viewer.scene.camera.setView({
            destination: {
                x: -2264713.773444937,
                y: 4437097.6365463445,
                z: 4052169.8549779626
            },
            orientation: {
                heading: 5.625615618387119,
                pitch: -0.5513619022102629,
                roll: 0.00001297575603054213
            }
        });
    },

    destroy() {
        this.viewer.entities.removeAll();
        this.viewer.imageryLayers.removeAll(true);
        this.viewer.destroy();
    },
}

export default cesiumInit;