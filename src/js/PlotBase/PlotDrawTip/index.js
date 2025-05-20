 //绘制鼠标提示类 
 import "./style.css"
 export default class PlotDrawTip {
     constructor(viewer) {
         this.viewer = viewer;
         this.createDom();
         this.addPostRender();
     }

     setContent(contents) {
         //contents为字符串数组 每个元素一行
         if (!contents) return;
         this.removeAllChild();
         let contentItem;
         contents.forEach(item => {
             contentItem = document.createElement("div");
             contentItem.innerHTML = item;
             this.container.appendChild(contentItem);
         })
     }

     updatePosition(newPosition) {
         this.position = newPosition;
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
         this.container.style.bottom = canvasHeight - windowPosition.y - 20 + "px";
         const elWidth = this.container.offsetWidth;
         this.container.style.left = windowPosition.x + 50 + "px";
     }

     //移除标绘
     remove() {
         this.viewer.cesiumWidget.container.removeChild(this.container); //删除DOM
         this.viewer.scene.postRender.removeEventListener(this.postRender, this); //移除事件监听
     }

     createDom() {
         this.container = document.createElement("div");
         this.container.classList.add("plot-draw-tip-container");
         this.viewer.cesiumWidget.container.appendChild(this.container);
     }

     removeAllChild() {　
         while (this.container.hasChildNodes())　　 {　　　　
             this.container.removeChild(this.container.firstChild);　　
         }
     }
 }