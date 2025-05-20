export default class CylinderEntity {
    constructor(viewer, position, text, options) {
        this.viewer = viewer;
        this.position = position;
        this.text = text;
        this.options = options || {};
        this.add();
    }

    add() {
        this.cylinderEntity = new Cesium.Entity({
            position: this.position,
            label: {
                text: this.text,
                fillColor: this.options.color,
                scale: 0.5,
                font: this.options.font || 'normal 42px MicroSoft YaHei',
                distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0, 7000000),
                scaleByDistance: new Cesium.NearFarScalar(50000, 1, 500000, 0.5),
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                style: Cesium.LabelStyle.FILL_AND_OUTLINE,
                pixelOffset: new Cesium.Cartesian2(0, -15),
                outlineWidth: 5,
                outlineColor: Cesium.Color.BLACK,
                disableDepthTestDistance: 500000
            }
        });
        this.viewer.entities.add(this.cylinderEntity);
    }

    remove() {
        this.viewer.entities.remove(this.cylinderEntity);
    }
}