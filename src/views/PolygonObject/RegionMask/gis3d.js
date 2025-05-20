//反选遮罩
import "@/js/XT3dPlugin/PolygonObject.js"

let cesiumInit = {
    init(el) {
        this.initViewer(el);
        this.addHefeiBoundary();
        this.setView();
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
            // imageryProvider: new Cesium.UrlTemplateImageryProvider({
            //     url: appConfig.imageryProvider
            // })
            imageryProvider: new Cesium.UrlTemplateImageryProvider({
                url: "https://webst02.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}"
            })
        });

    },

    //设置视角
    setView() {
        let flyToOpts = {
            destination: {
                x: -2674250.4954925748,
                y: 5166833.279358568,
                z: 3576208.4205758967
            },
            orientation: {
                heading: 0.002012290241086845,
                pitch: -1.5690706491841944,
                roll: 0
            }
        };
        this.viewer.scene.camera.flyTo(flyToOpts);
    },



    addHefeiBoundary() {
        fetch("static/data/hefei_bianjie.json").then(res => {
            return res.json();
        }).then(res => {
            let feature = res;
            let coordinates;
            if (feature.geometry.type == "MultiPolygon") {
                coordinates = feature.geometry.coordinates[0][0];
            } else if (feature.geometry.type == "Polygon") {
                coordinates = feature.geometry.coordinates[0];
            }

            let degreesArrayHeights = [];
            for (let i = 0; i < coordinates.length; i++) {
                const element = coordinates[i];
                degreesArrayHeights.push(element[0]);
                degreesArrayHeights.push(element[1]);
                degreesArrayHeights.push(0);
            }

            let positions = Cesium.Cartesian3.fromDegreesArrayHeights(degreesArrayHeights);
            let maskRegion = new xt3d.PolygonObject.MaskRegion(this.viewer, positions, {
                fillColor: Cesium.Color.BLUE.withAlpha(0.5), //填充色
                lineWidth: 2, //线宽
                lineColor: Cesium.Color.AQUA.withAlpha(0.7) //线颜色
            });
            // maskRegion.remove();
        });
    },



    destroy() {
        this.viewer.entities.removeAll();
        this.viewer.imageryLayers.removeAll(true);
        this.viewer.destroy();
    },
}
export default cesiumInit;