import "./Material.js"

export default class {
    constructor(viewer, options) {
        this.viewer = viewer;
        this.options = options;
        this.addCloudEntity();
    }

    addCloudEntity() {
        this.cloudEntity = this.viewer.entities.add({
            rectangle: {
                coordinates: Cesium.Rectangle.fromDegrees(-180.0, -90.0, 180.0, 90.0),
                material: new Cesium.CloudMaterialProperty({
                    color: Cesium.Color.WHITE.withAlpha(0.8),
                    duration: this.options.duration || 100000,
                    imgUrl: this.options.imgUrl
                }),
                height: this.options.height || 8000,
                distanceDisplayCondition: new Cesium.DistanceDisplayCondition(3000000, 100000000)
            }
        });
    }

    remove() {
        this.viewer.entities.remove(this.cloudEntity);
    }
}