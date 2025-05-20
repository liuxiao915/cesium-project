import "./style.css"
export default class {
    constructor(viewer) {
        this.viewer = viewer;
        this.init();
    }

    //初始化
    init() {
        this.createDom();
        this.addEvent();
    }

    createDom() {
        let $container = document.createElement("div");
        $container.classList.add("scene3d-mousedownview");

        let $cursor = document.createElement("div");
        $cursor.classList.add("scene3d-mousedownview-img");

        $container.appendChild($cursor);

        this.$container = $container;
        this.viewer.cesiumWidget.container.append($container);
    }

    addEvent() {
        this.viewer.scene.postRender.addEventListener(this.postRenderEvent, this);
        let handler = new Cesium.ScreenSpaceEventHandler(this.viewer.scene.canvas);

        //鼠标移动事件
        handler.setInputAction(e => {
            if (this.midDown == true) return;
            let windowPosition = e.endPosition;
            this.$container.style.top = windowPosition.y + "px";
            this.$container.style.left = windowPosition.x + "px";
            this.$container.classList.remove("scene3d-mousedownview-show");
        }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);

        //滚轮事件
        handler.setInputAction((e, d) => {
            this.$container.classList.add("scene3d-mousedownview-show");
        }, Cesium.ScreenSpaceEventType.WHEEL);

        //中键按下
        handler.setInputAction(e => {
            this.$container.classList.add("scene3d-mousedownview-show");
            this.midDown = true;
            let windowPosition = e.position;
            this.$container.style.top = windowPosition.y + "px";
            this.$container.style.left = windowPosition.x + "px";
        }, Cesium.ScreenSpaceEventType.MIDDLE_DOWN);

        //中键抬起
        handler.setInputAction(e => {
            this.$container.classList.remove("scene3d-mousedownview-show");
            this.midDown = false;
        }, Cesium.ScreenSpaceEventType.MIDDLE_UP);

        //相机移动结束
        this.viewer.camera.moveEnd.addEventListener(this.cameraMoveEndHanle, this);
        this.handler = handler;
    }

    //相机移动结束
    cameraMoveEndHanle() {
        this.$container.classList.remove("scene3d-mousedownview-show");
    }

    //关闭 
    remove() {
        this.viewer.camera.moveEnd.addEventListener(this.cameraMoveEndHanle);
        this.$container.remove();
        this.handler.destroy();
    }
}