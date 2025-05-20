 import "./style.css"
 export default class {
     constructor(viewer, position, label) {
         this.viewer = viewer;
         this.position = position;
         this.label = label;

         this.initDom();
         this.initEvent();
     }

     initDom() {
         this.$htmlContainer = document.createElement("div");
         this.$htmlContainer.classList.add("moveAnimation");

         let $text = document.createElement("div");
         $text.classList.add("is-shulie-item1");
         $text.innerHTML = this.label;
         this.$htmlContainer.appendChild($text);

         let $sanjiao_arrow = document.createElement("div");
         $sanjiao_arrow.classList.add("sanjiao_arrow");
         this.$htmlContainer.appendChild($sanjiao_arrow);

         let $line = document.createElement("div");
         $line.classList.add("pre-topCard-list-item-line1");
         this.$htmlContainer.appendChild($line);

         this.viewer.cesiumWidget.container.appendChild(this.$htmlContainer);
         this.viewer.scene.postRender.addEventListener(this.postRenderEvent, this);
     }

     initEvent() {
         this.viewer.scene.postRender.addEventListener(this.postRenderEventHandle, this);
     }

     postRenderEventHandle() {
         const canvasHeight = this.viewer.scene.canvas.height;
         const windowPosition = new Cesium.Cartesian2();
         Cesium.SceneTransforms.wgs84ToWindowCoordinates(this.viewer.scene, this.position, windowPosition);
         this.$htmlContainer.style.bottom = canvasHeight + 30 - windowPosition.y + "px";
         const elWidth = this.$htmlContainer.offsetWidth;
         this.$htmlContainer.style.left = windowPosition.x - (elWidth / 2) + "px";


         const cameraPosition = this.viewer.camera.position;
         let height = this.viewer.scene.globe.ellipsoid.cartesianToCartographic(cameraPosition).height;
         height += this.viewer.scene.globe.ellipsoid.maximumRadius;
         if (!(Cesium.Cartesian3.distance(cameraPosition, this.position) > height)) {
             this.$htmlContainer.style.display = "block"

             if (this.viewer.camera.positionCartographic.height > 6000) {
                 this.$htmlContainer.style.display = "none";
             } else {
                 this.$htmlContainer.style.display = "block";
             }
         } else {
             this.$htmlContainer.style.display = "none";
         }
     }

     remove() {
         this.viewer.scene.postRender.removeEventListener(this.postRenderEventHandle, this);
     }
 }