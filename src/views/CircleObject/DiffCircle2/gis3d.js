import "@/js/XT3dPlugin/CircleObject.js"
import "@/js/XT3dPlugin/BuildingEffects.js"

let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.loadBuildData();
        this.addCircles();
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
            shouldAnimate: false,
            imageryProvider: new Cesium.ArcGisMapServerImageryProvider({
                url: 'http://map.geoq.cn/arcgis/rest/services/ChinaOnlineStreetPurplishBlue/MapServer'
            })
        });
    },

    addCircles() {
        let p1 = {
            x: -1336621.3161093448,
            y: 5326891.653918462,
            z: 3232313.9045081865
        };
        let p2 = {
            x: -1336371.254927663,
            y: 5325664.063701625,
            z: 3234436.839795243
        };
        let p3 = {
            x: -1334301.2104443484,
            y: 5327066.724091915,
            z: 3233010.7269238452
        };
        let c1 = new xt3d.CircleObject.DiffCircle2(this.viewer, p1, {
            radius: 500,
            color: Cesium.Color.RED,
            speed: 4,
            url: "/static/images/circle/circlegradients.png"
        });
        let c2 = new xt3d.CircleObject.DiffCircle2(this.viewer, p2, {
            radius: 500,
            color: Cesium.Color.AQUA,
            speed: 4,
            url: "/static/images/circle/circlegradients.png"
        });
        let c3 = new xt3d.CircleObject.DiffCircle2(this.viewer, p3, {
            radius: 500,
            color: Cesium.Color.YELLOW,
            speed: 4,
            url: "/static/images/circle/circlegradients.png"
        });
    },

    //加载建筑物数据
    loadBuildData() {
        let tileset = this.viewer.scene.primitives.add(new Cesium.Cesium3DTileset({
            url: appConfig.dataServiceBaseUrl + "country_build/chengdu_ajust_clip/tileset.json"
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

    //设置视角
    setView() {
        this.viewer.scene.camera.setView({
            duration: 1,
            destination: {
                x: -1337790.7881094853,
                y: 5330396.094162445,
                z: 3231621.5380446212
            },
            orientation: {
                heading: 6.010538181825211,
                pitch: -0.6819480997380261,
                roll: 6.282163306739159,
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