export default class {
    constructor(viewer) {
        this.viewer = viewer;
    }

    getValue() {
        let c = new Cesium.Cartesian2(this.viewer.canvas.clientWidth / 2, this.viewer.canvas
            .clientHeight / 2)
        let position = this.viewer.camera.pickEllipsoid(c);
        if (!position)
            position = this.viewer.scene.pickPosition(c);

        if (!position) {
            return undefined;
        }
        let curPosition = Cesium.Ellipsoid.WGS84.cartesianToCartographic(position);
        let lon = curPosition.longitude * 180 / Math.PI;
        let lat = curPosition.latitude * 180 / Math.PI;

        return Cesium.Cartesian3.fromDegrees(lon, lat, curPosition.height);
    }
}