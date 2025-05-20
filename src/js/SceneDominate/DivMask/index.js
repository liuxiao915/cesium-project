import "./style.css"
export default class {
    constructor(viewer, style) {
        this.viewer = viewer;
        this.style = style || {};
        this.container = document.createElement("div");
        this.container.classList.add("div-mask");
        this.viewer.cesiumWidget.container.appendChild(this.container);
        if (this.style.color) {
            this.container.style.boxShadow = "inset 1px 0px 500px 170px " + this.style.color;
            this.container.style.zIndex = this.style.zIndex || 999;
        }
    }

    remove() {
        this.viewer.cesiumWidget.container.removeChild(this.container);
    }
}