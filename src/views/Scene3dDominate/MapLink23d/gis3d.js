//二三维联动  

import "@/js/XT3dPlugin/SceneDominate.js"

let cesiumInit = {
    init(viewerContainer, mapContainer) {
        this.initViewer(viewerContainer);
        this.initMap(mapContainer);
        this.mapLink23d = new xt3d.SceneDominate.MapLink23d(this.viewer, this.map);
        this.mapLink23d.activate();
        // this.mapLink23d.deactivate()//禁用
        this.mapLink23d.scene2map(); //场景同步到地图
        // this.mapLink23d.map2scene();//地图同步到场景
    },

    //初始化viewer
    initViewer(el) {
        this.viewer = new Cesium.Viewer(el, {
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
            imageryProvider: new Cesium.UrlTemplateImageryProvider({
                url: "https://webst02.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}"
            })
        });

        //是否开启抗锯齿
        this.viewer.scene.fxaa = true;
        this.viewer.scene.postProcessStages.fxaa.enabled = true;
    },

    initMap(el) {
        this.map = new ol.Map({
            target: el,
            layers: [
                new ol.layer.Tile({
                    source: new ol.source.XYZ({
                        url: 'http://wprd0{1-4}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&style=7&x={x}&y={y}&z={z}'
                            //url: "https://webst02.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}"
                    })
                })
            ],
            view: new ol.View({
                center: [115.471469, 38.879952],
                zoom: 16,
                projection: 'EPSG:4326'
            }),
            controls: ol.control.defaults({ zoom: false })
        });
    },

    destroy() {
        this.viewer.entities.removeAll();
        this.viewer.imageryLayers.removeAll(true);
        this.viewer.destroy();
    },
}
export default cesiumInit;