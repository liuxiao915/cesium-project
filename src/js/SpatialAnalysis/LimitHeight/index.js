//限高分析类
export default class {
    constructor(viewer, degreesArray, height, style) {
        this.viewer = viewer;
        this.degreesArray = degreesArray;
        this.height = height;
        this.style = style || {};
        this.init();
    }

    init() {
        this.viewer.scene.invertClassification = true;
        this.viewer.scene.invertClassificationColor = this.style.color || new Cesium.Color(1, 1, 1, 1);
        this.addBottomPolygon();
        this.addPrimitive();
    }

    //添加底部面
    addBottomPolygon() {
        this.bottomPolygon = this.viewer.entities.add({
            polygon: {
                hierarchy: new Cesium.PolygonHierarchy(Cesium.Cartesian3.fromDegreesArray(this.degreesArray)),
                height: new Cesium.CallbackProperty(e => {
                    return this.height;
                }, false),
                material: Cesium.Color.YELLOW.withAlpha(0.2),
                outline: true,
                outlineColor: Cesium.Color.RED
            }
        })
    }

    addPrimitive() {
        let geometry = this.createGeometry();
        this.addClassificationPrimitive(geometry);
    }

    //改变高度
    setHeight(height) {
        this.height = height || 100;
        this.removePrimitive();
        this.addPrimitive();
    }

    createGeometry() {
        return new Cesium.PolygonGeometry({
            polygonHierarchy: new Cesium.PolygonHierarchy(
                Cesium.Cartesian3.fromDegreesArray(this.degreesArray)
            ),
            perPositionHeight: true,
            height: this.height,
            extrudedHeight: 200000,
        });
    }

    addClassificationPrimitive(polygonGeometry) {
        this.cPrimitive = this.viewer.scene.primitives.add(
            new Cesium.ClassificationPrimitive({
                geometryInstances: new Cesium.GeometryInstance({
                    geometry: Cesium.PolygonGeometry.createGeometry(polygonGeometry),
                    attributes: {
                        color: Cesium.ColorGeometryInstanceAttribute.fromColor(
                            Cesium.Color.RED.withAlpha(0.6) //颜色值
                        ),
                        show: new Cesium.ShowGeometryInstanceAttribute(true),
                    },
                }),
                classificationType: Cesium.ClassificationType.CESIUM_3D_TILE,
                asynchronous: !1,
            })
        );
    }

    removePrimitive() {
        this.viewer.scene.primitives.remove(this.cPrimitive)
    }

    remove() {
        this.viewer.scene.invertClassification = false;
        this.viewer.entities.remove(this.bottomPolygon);
    }
}