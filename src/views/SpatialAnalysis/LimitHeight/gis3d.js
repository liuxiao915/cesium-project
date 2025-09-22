 //限高分析 
 import "@/js/XT3dPlugin/SpatialAnalysis.js"

 let cesiumInit = {
     init(el) {
         this.initViewer(el);
         this.load3dtiles();
         this.initLimitHeight();
         this.setView();
     },

     //初始化viewer
     initViewer(el) {
         this.viewer = new Cesium.Viewer(el, {
             infoBox: false,
             selectionIndicator: false,
             navigation: false,
             animation: false,
             shouldAnimate: false,
             timeline: false,
             baseLayerPicker: false,
             geocoder: false,
             homeButton: false,
             sceneModePicker: false,
             navigationHelpButton: false,
             terrainProvider: new Cesium.CesiumTerrainProvider({
                 url: appConfig.dataServiceBaseUrl + "localter",
                 requestWaterMask: true,
                 requestVertexNormals: true
             }),
             imageryProvider: new Cesium.UrlTemplateImageryProvider({
                 url: appConfig.imageryProvider
                // url: "https://a.tiles.mapbox.com/v4/mapbox.satellite/{z}/{x}/{y}.png?access_token=pk.eyJ1IjoibWFyc2dpcyIsImEiOiJja2Fod2xlanIwNjJzMnhvMXBkMnNqcjVpIn0.WnxikCaN2KV_zn9tLZO77A"
             })
         });
         this.viewer.scene.globe.depthTestAgainstTerrain = true; //默认为false  
     },

     initLimitHeight() {
         let degreesArray = [
             106.45224958602313, 29.502082431529605,
             106.45910133236332, 29.501976009839993,
             106.45890416479318, 29.509294836065408,
             106.45177399251149, 29.509188949670655,
         ];
         this.limitHeight = new xt3d.SpatialAnalysis.LimitHeight(this.viewer, degreesArray, 60);
         //  this.limitHeight.remove();
     },

     //加载三维模型
     load3dtiles() {
         var tileset = this.viewer.scene.primitives.add(
             new Cesium.Cesium3DTileset({
                 url: appConfig.zy3dtiles,
             })
         );

         tileset.readyPromise
             .then(tileset => {
                 this.tileset = tileset;
                 this.setTilesetHeight(55);
             })
             .otherwise(function(error) {
                 console.log(error);
             });
     },

     //设置模型高度 否则飘在空中
     setTilesetHeight(height) {
         var cartographic = Cesium.Cartographic.fromCartesian(
             this.tileset.boundingSphere.center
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
         this.tileset.modelMatrix = Cesium.Matrix4.fromTranslation(translation);
     },

     setView() {
         let flyToOpts = {
             destination: {
                 x: -1574126.763238163,
                 y: 5327849.101239964,
                 z: 3123686.130276244
             },
             orientation: {
                 heading: 3.6890111683451288,
                 pitch: -0.5345050243680456,
                 roll: 6.2814491879937275
             },
             duration: 1
         };
         this.viewer.scene.camera.setView(flyToOpts);
     },

     destroy() {
         this.viewer.entities.removeAll();
         this.viewer.imageryLayers.removeAll(true);
         this.viewer.destroy();
     },
 }
 export default cesiumInit;