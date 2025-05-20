export default class {
    constructor(viewer, bgUrl) {
        this.viewer = viewer;
        this.bgUrl = bgUrl;
        this.init();
    }

    init() {
        this.viewer.scene.skyBox.show = false;
        this.viewer.scene.backgroundColor = new Cesium.Color(0.0, 0.0, 0.0, 0.0);
        this.viewer.container.style.cssText = 'background: url(' + this.bgUrl + ');  background-size: cover;';
    }

    remove() {
        this.viewer.scene.skyBox.show = true;
        this.viewer.scene.backgroundColor = new Cesium.Color(0.0, 0.0, 0.0, 0.0);
        this.viewer.container.style.cssText = "";
    }
}