export default class {
    constructor(viewer, property, style) {
        this.viewer = viewer;
        this.property = property;
        this.style = style || {};

        this.addCylinder();
    }

    addCylinder() {
        this.cylinder = this.viewer.entities.add({
            position: new Cesium.CallbackProperty(e => {
                return this.getPostion();
            }, false),
            cylinder: {
                length: this.style.length || 100,
                topRadius: 0,
                bottomRadius: 20,
                material: Cesium.Color.RED.withAlpha(0.6)
            }
        })
    }

    getPostion() {
        let position = this.property.getValue(this.viewer.clock.currentTime);
        let c = Cesium.Cartographic.fromCartesian(position);
        return Cesium.Cartesian3.fromRadians(c.longitude, c.latitude, c.height - (this.style.length || 100 / 2));
    }

    remove() {
        this.viewer.scene.postRender.removeEventListener(this.postRenderHandler, this);
        this.viewer.entity.remove(this.cylinder);
    }
}