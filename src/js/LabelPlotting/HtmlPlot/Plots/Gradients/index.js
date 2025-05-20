 import PlotBase from '../../PlotBase'
 import PlotTypes from '../../PlotTypes'

 export default class GradientsLabelPlot extends PlotBase {
     constructor(viewer, geoFeature) {
         super(viewer, geoFeature);

         this.properties.plotType = PlotTypes.GRADIENTSLABEL; //标绘类型
         this.properties.plotName = "渐变文本"; //标绘名称 
         this.label = this.properties.attr.label;
         this.createDom();
         this.container.onclick = e => {
             //从图层对象上设置选中对象
             if (this.layer && this.layer.setSelectedPlot) {
                 this.layer.setSelectedPlot(this);
             }
         }
         this.addPostRender();
     }

     createDom() {
         this.container = document.createElement("div");
         this.container.classList.add("gradients-label-container");
         let label = document.createElement("div");
         label.innerHTML = this.label;
         this.labelHtml = label;
         this.container.appendChild(label);
         this.viewer.cesiumWidget.container.appendChild(this.container);
     }


     //添加场景事件
     addPostRender() {
         this.viewer.scene.postRender.addEventListener(this.postRender, this);
     }

     //场景渲染事件 实时更新标签的位置 使其与笛卡尔坐标一致
     postRender() {
         if (!this.container || !this.container.style) return;
         const canvasHeight = this.viewer.scene.canvas.height;
         const windowPosition = new Cesium.Cartesian2();
         Cesium.SceneTransforms.wgs84ToWindowCoordinates(this.viewer.scene, this.position, windowPosition);
         this.container.style.bottom = canvasHeight - windowPosition.y + 40 + "px";
         const elWidth = this.container.offsetWidth;
         this.container.style.left = windowPosition.x - (elWidth / 2) + "px";

         if (this.viewer.camera.positionCartographic.height > 2000) {
             this.container.style.display = "none";
         } else {
             this.container.style.display = "block";
         }
     }
 }