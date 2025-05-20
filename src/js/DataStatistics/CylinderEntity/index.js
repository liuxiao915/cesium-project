export default class CylinderEntity {
    constructor(viewer, position, options) {
        this.viewer = viewer;
        this.position = position;
        this.options = options || {};
        this.add();
    }

    add() {
        this.cylinderEntity = new Cesium.Entity({
            name: 'cylinder',
            position: this.position,
            html: this.options.html || "",
            cylinder: new Cesium.CylinderGraphics({
                topRadius: this.options.topRadius,
                bottomRadius: this.options.bottomRadius,
                length: this.options.length,
                material: this.options.color
            })
        });
        this.viewer.entities.add(this.cylinderEntity);
    }

    remove() {
        this.viewer.entities.remove(this.cylinderEntity);
    }
}