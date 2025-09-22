// xt3d.PointObject.DivPoint   实例
import "@/js/XT3dPlugin/PointObject.js"

let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.addDivPoints();
        this.setView();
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
            terrainProvider: new Cesium.CesiumTerrainProvider({
                url: "http://data.marsgis.cn/terrain",
                requestWaterMask: true,
                requestVertexNormals: true
            }),
            imageryProvider: new Cesium.UrlTemplateImageryProvider({
                url: appConfig.imageryProvider
                // url: "https://a.tiles.mapbox.com/v4/mapbox.satellite/{z}/{x}/{y}.png?access_token=pk.eyJ1IjoibWFyc2dpcyIsImEiOiJja2Fod2xlanIwNjJzMnhvMXBkMnNqcjVpIn0.WnxikCaN2KV_zn9tLZO77A"
            })
        });
        this.viewer.scene.globe.depthTestAgainstTerrain = true;

    },

    //添加divpoint
    addDivPoints() {
        let position = Cesium.Cartesian3.fromDegrees(116.274028, 30.978035, 944.63);
        let divPoint = new xt3d.PointObject.DivPoint(this.viewer, position, {
            name: "明山泉水",
            flow: 88.3,
            stage: 20.02,
            status: [{
                num: 1,
                state: 0,
                stateName: "关闭状态"
            }, {
                num: 2,
                state: 1,
                stateName: "正常状态"
            }]
        });

        position = Cesium.Cartesian3.fromDegrees(116.261625, 30.985559, 1172.21);
        divPoint = new xt3d.PointObject.DivPoint(this.viewer, position, {
            name: "南岭水厂",
            flow: 98.3,
            stage: 30.04,
            status: [{
                num: 1,
                state: 0,
                stateName: "关闭状态"
            }, {
                num: 2,
                state: 1,
                stateName: "正常状态"
            }, {
                num: 3,
                state: 2,
                stateName: "中间状态"
            }]
        });

        position = Cesium.Cartesian3.fromDegrees(116.272111, 30.98754, 938.13);
        divPoint = new xt3d.PointObject.DivPoint(this.viewer, position, {
            name: "三桥水厂",
            flow: 95.3,
            stage: 32.04,
            status: [{
                num: 1,
                state: 0,
                stateName: "关闭状态"
            }, {
                num: 2,
                state: 1,
                stateName: "正常状态"
            }]
        });
    },

    //设置默认视图
    setView() {
        let flyToOpts = {
            destination: {
                x: -2423889.8749900186,
                y: 4909558.020418335,
                z: 3267657.2345441836
            },
            orientation: {
                heading: 3.7426609979356034,
                pitch: -0.9521550075200276,
                roll: 6.2803081630469535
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