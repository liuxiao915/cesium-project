// https://www.highcharts.com.cn/docs/start-introduction highcharts图表库
import "./style.css"
export default class ChartWindow {
    constructor(viewer, position, title, options, style) {
        this.viewer = viewer;
        this.position = position;
        this.title = title;
        this.options = options;
        this.style = style || {};
        this.init();
    }

    //初始化
    init() {
        this.createDom();
        this.addEvent();
    }

    createDom() {
        let $container = document.createElement("div");
        $container.classList.add("chart-popup3d-container");

        let $header = document.createElement("div");
        $header.classList.add("chart-popup3d-header");
        $container.appendChild($header);

        let $title = document.createElement("span");
        $title.innerHTML = this.title;
        $title.classList.add("chart-popup3d-header-title");
        $header.appendChild($title);

        let $close = document.createElement("span");
        $close.innerHTML = "×";
        $close.classList.add("chart-popup3d-close");
        $header.appendChild($close);

        let $body = document.createElement("div");
        $body.classList.add("chart-popup3d-body");
        $container.appendChild($body);
        this.$container = $container;
        this.$body = $body;
        this.viewer.cesiumWidget.container.append($container);
        //点击关闭按钮时关闭窗口
        $close.onclick = (e) => {
            this.close();
        };
        this.createchart();
    }

    createchart() {
        let $chart = document.createElement("div");
        $chart.classList.add("chart-body");
        this.$body.appendChild($chart);
        this.chart = Highcharts.chart($chart, this.options);
    }

    addEvent() {
        this.viewer.scene.postRender.addEventListener(this.postRenderEvent, this);
    }

    postRenderEvent() {
        const canvasHeight = this.viewer.scene.canvas.height;
        const windowPosition = new Cesium.Cartesian2();
        Cesium.SceneTransforms.wgs84ToWindowCoordinates(this.viewer.scene, this.position, windowPosition);
        this.$container.style.bottom = canvasHeight - windowPosition.y + 40 + "px";
        this.$container.style.left = windowPosition.x + 20 + "px";
    }

    //关闭 
    close() {
        this.viewer.scene.postRender.removeEventListener(this.postRenderEvent, this);
        this.$container.remove();
    }
}