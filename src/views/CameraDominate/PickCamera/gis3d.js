 import "@/js/XT3dPlugin/XT3dUtils.js"

 let cesiumInit = {
     init(el) {
         this.initViewer(el);
         this.load3dtiles();
         this.setView();

         //注册鼠标点击事件
         //在点击事件中获取相机参数
         new Cesium.ScreenSpaceEventHandler(this.viewer.scene.canvas).setInputAction(e => {
             let view = xt3d.Utils.pickCamera(this.viewer.scene);
             console.log(view);
             alert(JSON.stringify(view));
         }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
     },

     //初始化viewer
     initViewer(el) {
         this.viewer = new Cesium.Viewer(el, {
             infoBox: false,
             selectionIndicator: false,
             navigation: false,
             animation: false,
             timeline: false,
             baseLayerPicker: false,
             geocoder: false,
             homeButton: false,
             sceneModePicker: false,
             navigationHelpButton: false,
             shouldAnimate: true,
             imageryProvider: new Cesium.ArcGisMapServerImageryProvider({
                 url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer'
             }),
         });
         this.viewer.scene.globe.depthTestAgainstTerrain = true; //默认为false 
     },

     load3dtiles() {
         let tileset = this.viewer.scene.primitives.add(
             new Cesium.Cesium3DTileset({
                 url: "http://earthsdk.com/v/last/Apps/assets/dayanta/tileset.json",
             })
         );

         tileset.readyPromise
             .then(tileset => {
                 this.setTilesetHeight(tileset, 20);
             })
             .otherwise(function(error) {
                 console.log(error);
             });
     },

     //调整3dtiles的高度位置
     setTilesetHeight(tileset, height) {
         var cartographic = Cesium.Cartographic.fromCartesian(
             tileset.boundingSphere.center
         );
         var surface = Cesium.Cartesian3.fromRadians(
             cartographic.longitude,
             cartographic.latitude,
             cartographic.height
         );
         var offset = Cesium.Cartesian3.fromRadians(
             cartographic.longitude,
             cartographic.latitude, height
         );
         var translation = Cesium.Cartesian3.subtract(
             offset,
             surface,
             new Cesium.Cartesian3()
         );
         tileset.modelMatrix = Cesium.Matrix4.fromTranslation(translation);
     },

     //设置视角
     setView() {
         let flyToOpts = {
             destination: {
                 x: -1716525.4969477633,
                 y: 4993407.663676747,
                 z: 3567137.3606298086
             },
             orientation: {
                 heading: 4.665978579511961,
                 pitch: -0.6091116550258411,
                 roll: 6.283164494256419
             },
             duration: 1
         };
         this.viewer.scene.camera.setView(flyToOpts);
     },


     destroy() {
         this.viewer.entities.removeAll();
         this.viewer.imageryLayers.removeAll(true);
         this.viewer.destroy();
     }
 }


 export default cesiumInit;