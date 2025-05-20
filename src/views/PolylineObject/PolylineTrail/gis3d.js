// 尾迹线  
import "@/js/XT3dPlugin/PolylineObject.js"
import "@/js/XT3dPlugin/BuildingEffects.js"

let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.addData();
        this.setView();
    },

    //初始化viewer
    initViewer(el) {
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
        });
        this.viewer.imageryLayers.removeAll(true); //删除所有底图 
        //是否开启抗锯齿
        this.viewer.scene.fxaa = true;
        this.viewer.scene.postProcessStages.fxaa.enabled = true;

    },

    //添加数据
    addData() {
        this.loadBuildData();
        this.addPolyline1();
        this.addPolyline2();
        this.addPolyline3();
    },

    addPolyline1() {
        var promise = Cesium.GeoJsonDataSource.load('static/data/nanshan/nanshan-road1.geojson');
        promise.then((dataSource) => {
            this.viewer.dataSources.add(dataSource);
            let values = dataSource.entities.values;

            for (var i = 0; i < values.length; i++) {
                var line = values[i];
                line.polyline.material = new xt3d.PolylineObject.PolylineTrailMaterialProperty({
                    speed: 4 * Math.random(),
                    color: Cesium.Color.YELLOW,
                    percent: 0.5,
                    gradient: 0.01,
                });
                line.polyline.width = 3;
            }
        }).otherwise(function(error) {
            console.log(error)
        });
    },

    addPolyline2() {
        var promise = Cesium.GeoJsonDataSource.load('static/data/nanshan/nanshan-road2.geojson');
        promise.then((dataSource) => {
            this.viewer.dataSources.add(dataSource);
            let values = dataSource.entities.values;

            for (var i = 0; i < values.length; i++) {
                var line = values[i];
                line.polyline.material = new xt3d.PolylineObject.PolylineTrailMaterialProperty({
                    speed: 5 * Math.random(),
                    color: Cesium.Color.CYAN,
                    percent: 0.5,
                    gradient: 0.01,
                });
                line.polyline.width = 3;
            }
        }).otherwise(function(error) {
            console.log(error)
        });
    },

    addPolyline3() {
        var promise = Cesium.GeoJsonDataSource.load('static/data/nanshan/nanshan-road3.geojson');
        promise.then((dataSource) => {
            this.viewer.dataSources.add(dataSource);
            let values = dataSource.entities.values;

            for (var i = 0; i < values.length; i++) {
                var line = values[i];
                line.polyline.material = new xt3d.PolylineObject.PolylineTrailMaterialProperty({
                    speed: 6 * Math.random(),
                    color: Cesium.Color.RED,
                    percent: 0.5,
                    gradient: 0.01,
                });
                line.polyline.width = 3;
            }
        }).otherwise(function(error) {
            console.log(error)
        });
    },

    //加载建筑物数据
    loadBuildData() {
        let tileset = this.viewer.scene.primitives.add(new Cesium.Cesium3DTileset({
            url: "static/data/nanshan/nanshan_buildings/tileset.json"
        }));
        tileset.readyPromise.then((tileset) => {
            let cs = new xt3d.BuildingEffects.CustomShaderEffect(this.viewer, tileset, {

                color: '0.2, 0.5, 1.0, 1.0', //颜色 rgba 浮点型 
                glowRange: true, //是否显示光环
                glowRangeHeight: '100.0', //光环范围 浮点型
            });
        }).otherwise(function(error) {
            console.error(error);
        });
    },

    setView() {
        this.viewer.scene.camera.setView({
            duration: 1,
            destination: {
                x: -2392152.372495393,
                y: 5389303.638930457,
                z: 2426554.4952483447
            },
            orientation: {
                heading: 6.23986332651069,
                pitch: -0.6180741519438153,
                roll: 6.283059179056622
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