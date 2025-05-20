import "./style.css"
export default class {
    constructor(viewer, splitLayer, splitDirection) {
        this.viewer = viewer;
        this.splitLayer = splitLayer;
        this.splitLayer = this.viewer.imageryLayers.addImageryProvider(splitLayer);
        this.splitLayer.splitDirection = splitDirection; //LEFT为左边
        this.initSlider();
    }

    initSlider() {
        let slider = document.createElement("div");
        slider.classList.add('cesium-image-layer-split');
        this.viewer.cesiumWidget.container.appendChild(slider);

        this.registEvent(slider);
        this.viewer.scene.imagerySplitPosition = slider.offsetLeft / slider.parentElement.offsetWidth;
    }

    //注册事件
    registEvent(slider) {
        let handler = new Cesium.ScreenSpaceEventHandler(slider);
        let moveActive = false;

        handler.setInputAction(() => {
            moveActive = true;
        }, Cesium.ScreenSpaceEventType.LEFT_DOWN);

        handler.setInputAction((e) => {
            if (!moveActive) {
                return;
            }
            let splitPosition = (slider.offsetLeft + e.endPosition.x) / slider.parentElement.offsetWidth;
            slider.style.left = 100.0 * splitPosition + "%";
            this.viewer.scene.imagerySplitPosition = splitPosition
        }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);

        handler.setInputAction(() => {
            moveActive = false;
        }, Cesium.ScreenSpaceEventType.LEFT_UP);
        this.handler = handler;
        this.slider = slider;
    }

    removeSplitLayer() {
        this.viewer.imageryLayers.remove(this.splitLayer);
        this.splitLayer = undefined;
        this.slider.remove();
        this.handler.destroy();
    }

    destroy() {
        this.removeSplitLayer();
    }

    remove() {
        this.destroy();
    }
}