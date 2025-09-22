 //可视域分析 
 import "@/js/XT3dPlugin/SpatialAnalysis.js"

 let cesiumInit = {
     init(el) {
         this.initViewer(el);
         this.load3dtiles();
         this.flyToBuilding();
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
             homeButton: true,
             sceneModePicker: false,
             navigationHelpButton: false,
             shouldAnimate: true,
             terrainProvider: new Cesium.CesiumTerrainProvider({
                 url: "http://data.marsgis.cn/terrain",
                 requestWaterMask: true,
                 requestVertexNormals: true
             }),
             imageryProvider: new Cesium.UrlTemplateImageryProvider({
                 url: appConfig.imageryProvider
                // url: "https://a.tiles.mapbox.com/v4/mapbox.satellite/{z}/{x}/{y}.png?access_token=pk.eyJ1IjoibWFyc2dpcyIsImEiOiJja2Fod2xlanIwNjJzMnhvMXBkMnNqcjVpIn0.WnxikCaN2KV_zn9tLZO77A"
             })
         });
         //是否开启抗锯齿
         this.viewer.scene.fxaa = true;
         this.viewer.scene.postProcessStages.fxaa.enabled = true;

         this.viewer.scene.globe.depthTestAgainstTerrain = true;
     },

     //加载三维模型
     load3dtiles() {
         let tileset = this.viewer.scene.primitives.add(
             new Cesium.Cesium3DTileset({
                 url: "http://earthsdk.com/v/last/Apps/assets/dayanta/tileset.json"
             })
         );

         tileset.readyPromise
             .then(tileset => {

             })
             .otherwise(function(error) {
                 console.log(error);
             });
     },

     //添加
     addViewShed() {
         this.removeViewShed();
         this.viewShed = new xt3d.SpatialAnalysis.ViewShedExt(this.viewer, {});
     },

     //删除
     removeViewShed() {
         if (this.viewShed) {
             this.viewShed.remove();
             this.viewShed = undefined;
         }
     },

     //飞到模型
     flyToBuilding() {
         let flyToOpts = {
             destination: {
                 x: -1715626.941886398,
                 y: 4994015.64031762,
                 z: 3566594.273362912
             },
             orientation: {
                 heading: 0.10240030504560238,
                 pitch: -0.5323759577559661,
                 roll: 0.0003696955985770245
             },
             duration: 1
         };
         this.viewer.scene.camera.flyTo(flyToOpts);
     },

     //飞到山区
     flyToMountain() {
         let flyToOpts = {
             destination: {
                 x: -1740767.9550157,
                 y: 4978192.281007591,
                 z: 3580482.005344708
             },
             orientation: {
                 heading: 3.8851659910674066,
                 pitch: -0.7095090517866414,
                 roll: 6.2804022946266045
             },
             duration: 1
         };
         this.viewer.scene.camera.flyTo(flyToOpts);
     },

     destroy() {
         this.viewer.entities.removeAll();
         this.viewer.imageryLayers.removeAll(true);
         this.viewer.destroy();
     },
 }
 export default cesiumInit;