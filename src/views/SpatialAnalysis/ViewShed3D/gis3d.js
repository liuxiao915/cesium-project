 //可视域分析 
 import "@/js/XT3dPlugin/SpatialAnalysis.js"

 let cesiumInit = {
     init(el) {
         this.initViewer(el);
         this.load3dtiles();
         this.setView();
         this.viewShedDraw = new xt3d.SpatialAnalysis.ViewShed3D(this.viewer);
     },

     //添加可视域分析
     add() {
         this.viewShedDraw.activate();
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
             shouldAnimate: false,
             //  terrainProvider: new Cesium.ArcGISTiledElevationTerrainProvider({
             //      url: 'https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer',
             //  }),
             imageryProvider: new Cesium.ArcGisMapServerImageryProvider({
                 url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer'
             })
         });
         //是否开启抗锯齿
         this.viewer.scene.fxaa = true;
         this.viewer.scene.postProcessStages.fxaa.enabled = true;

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
                 this.tileset = tileset;
                 this.setTilesetHeight(tileset);
             })
             .otherwise(function(error) {
                 console.log(error);
             });
     },


     //调整3dtiles的高度位置
     setTilesetHeight(tileset) {
         let cartographic = Cesium.Cartographic.fromCartesian(
             tileset.boundingSphere.center
         );
         let surface = Cesium.Cartesian3.fromRadians(
             cartographic.longitude,
             cartographic.latitude,
             cartographic.height
         );
         let offset = Cesium.Cartesian3.fromRadians(
             cartographic.longitude,
             cartographic.latitude,
             20
         );
         let translation = Cesium.Cartesian3.subtract(
             offset,
             surface,
             new Cesium.Cartesian3()
         );
         tileset.modelMatrix = Cesium.Matrix4.fromTranslation(translation);
     },

     //设置初始视角
     setView() {
         let flyToOpts = {
             destination: {
                 x: -1715409.562837149,
                 y: 4993440.195172727,
                 z: 3566464.775408765
             },
             orientation: {
                 heading: 0.10239989100003832,
                 pitch: -0.532365037425917,
                 roll: 0.00037077146741548717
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