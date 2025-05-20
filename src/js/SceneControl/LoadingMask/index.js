import "./style.css"
export default class {
    constructor(viewer, style) {
        this.viewer = viewer;
        this.style = style || {};
        this.container = document.createElement("div");
        this.container.classList.add("loading-mask");
        this.viewer.cesiumWidget.container.appendChild(this.container);

        this.container.onclick = e => {
            this.remove();
        }
    }

    remove() {
        if (!this.container) return;
        this.viewer.cesiumWidget.container.removeChild(this.container);
        this.container = undefined;
    }
}