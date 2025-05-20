export default class {
    constructor(viewer, params) {
        this.viewer = viewer;
        this.params = params || {};
        this.addPath();
    }

    addPath() {
        this.path = this.viewer.entities.add({
            position: this.params.position,
            orientation: this.params.orientation,
            model: this.params.model,
            label: this.params.label,
            path: new Cesium.PathGraphics({
                show: true,
                width: 3,
                leadTime: 0,
                trailTime: 3600,
                material: Cesium.Color.RED,
                ...this.params.style
            }),
        })
    }

    remove() {
        this.viewer.entity.remove(this.path);
    }
}