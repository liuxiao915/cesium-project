 import './style.css'
 export default class StackPopup {
     constructor(viewer, position, html) {
         this.viewer = viewer;
         this.position = position;
         this.html = html;
         this.createDom();
         this.initEvent();
     }

     createDom() {
         let container = document.createElement("div");
         container.classList.add("stack-graphic-popup");

         const popupPanel = document.createElement('div');
         popupPanel.className = 'stack-graphic-popup-panel';
         popupPanel.innerHTML = this.html;

         const popupBottom = document.createElement('div');
         popupBottom.className = 'stack-graphic-popup-bottom';
         container.appendChild(popupPanel);
         container.appendChild(popupBottom);
         this.container = container;
         this.viewer.container.appendChild(container);
     }

     initEvent() {
         const canvasHeight = this.viewer.scene.canvas.height;
         const windowPosition = new Cesium.Cartesian2();
         Cesium.SceneTransforms.wgs84ToWindowCoordinates(this.viewer.scene, this.position, windowPosition);
         this.container.style.bottom = canvasHeight - windowPosition.y + 20 + "px";
         const elWidth = this.container.offsetWidth;
         this.container.style.left = windowPosition.x - (elWidth / 2) + "px";
     }

     remove() {
         this.container.remove();
     }
 }