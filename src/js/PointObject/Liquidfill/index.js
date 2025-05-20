//水球图
export default class Liquidfill {
    constructor(viewer, position, option) {
        this.viewer = viewer;
        this.position = position;
        this.option = option;
        this.domId = "liquidfill_" + new Date().getTime();
        this.createDom();
        this.initChart();
        this.addPostRender();
    }


    //添加场景事件
    addPostRender() {
        this.viewer.scene.postRender.addEventListener(this.postRender, this);
    }

    //场景渲染事件 实时更新标签的位置 使其与笛卡尔坐标一致
    postRender() {
        if (!this.container || !this.container.style) return;
        if (!this.position) return;

        const canvasHeight = this.viewer.scene.canvas.height;
        const windowPosition = new Cesium.Cartesian2();
        Cesium.SceneTransforms.wgs84ToWindowCoordinates(this.viewer.scene, this.position, windowPosition);
        this.container.style.bottom = canvasHeight - windowPosition.y + 10 + "px";
        const elWidth = this.container.offsetWidth;
        this.container.style.left = windowPosition.x - (elWidth / 2) + "px";

        if (this.viewer.camera.positionCartographic.height > 1000) {
            this.container.style.display = "none";
        } else {
            this.container.style.display = "block";
        }
    }

    //移除标绘
    remove() {
        this.viewer.scene.postRender.removeEventListener(this.postRender, this); //移除事件监听
        this.chart.dispose(); //销毁图表
        this.viewer.cesiumWidget.container.removeChild(this.container); //删除DOM
    }

    //创建dom元素
    createDom() {
        this.container = document.createElement("div");
        this.container.style.cssText = "position:absolute;height:80px;width:80px;pointer-events:none";
        this.container.setAttribute("id", this.domId)
        this.viewer.cesiumWidget.container.appendChild(this.container);
    }

    //初始化图表
    initChart() {
        this.chart = echarts.init(this.container);
        if (!this.option) this.option = this.getOption();
        this.chart.setOption(this.option);
    }

    //默认参数
    getOption() {
        return {
            series: [{
                type: "liquidFill",
                data: [0.51],
                radius: "90%",
                outline: {
                    show: false
                },
                label: {
                    position: ["50%", "65%"],
                    textStyle: {
                        fontSize: 15,
                        fontFamily: "Lobster Two"
                    }
                },
                itemStyle: {
                    color: "#ff9501"
                }
            }]
        };
    }
}