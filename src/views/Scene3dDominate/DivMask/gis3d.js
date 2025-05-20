 // 界面遮罩  
 import "@/js/XT3dPlugin/SceneDominate.js"

 let cesiumInit = {
     init(el) {
         this.initViewer(el);
         this.load3dtiles();
         this.setView();

         let divMask = new xt3d.SceneDominate.DivMask(this.viewer, {
             color: "#000000",
             zIndex: 999
         });
         //  divMask.remove();
     },

     //初始化viewer
     initViewer(el) {
         let imageryProvider =
            //  new Cesium.UrlTemplateImageryProvider({
            //      url: "https://api.mapbox.com/styles/v1/marsgis/cki0a0ire3jvh19r92vwfau1e/tiles/512/{z}/{x}/{y}@2x?access_token=pk.eyJ1IjoibWFyc2dpcyIsImEiOiJja2Fod2xlanIwNjJzMnhvMXBkMnNqcjVpIn0.WnxikCaN2KV_zn9tLZO77A"
            //  })
             new Cesium.ArcGisMapServerImageryProvider({
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer'
            })
         imageryProvider.defaultBrightness = 0.1;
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
             imageryProvider: imageryProvider
         });
         //是否开启抗锯齿
         this.viewer.scene.fxaa = true;
         this.viewer.scene.postProcessStages.fxaa.enabled = true;
     },

     //设置初始视角
     setView() {
         let flyToOpts = {
             destination: {
                 x: -1236223.6819662587,
                 y: 5015662.206137974,
                 z: 3731487.4840254323
             },
             orientation: {
                 heading: 5.831733260935836,
                 pitch: -0.5074475966011165,
                 roll: 6.281589558194286
             },
             duration: 1
         };
         this.viewer.scene.camera.setView(flyToOpts);
     },


     //加载三维模型
     load3dtiles() {
         var tileset = this.viewer.scene.primitives.add(
             new Cesium.Cesium3DTileset({
                 url: appConfig.dataServiceBaseUrl + "/country_build/lanzhou/tileset.json"
             })
         );

         tileset.readyPromise
             .then(tileset => {
                 this.tileset = tileset;
                 tileset.style = new Cesium.Cesium3DTileStyle({
                     color: {
                         conditions: [
                             ['${Floor} >= 16', 'rgb(59 178 208)'],
                             ['${Floor} >= 13', 'rgb(21 209 242)'],
                             ['${Floor} >= 8', 'rgb(21 209 242)'],
                             ['${Floor} >= 3', 'rgb(34 59 83)'],
                             ['true', 'rgb(251 176 59)']
                         ]
                     }
                 });
             })
             .otherwise(function(error) {
                 console.log(error);
             });
     },

     destroy() {
         this.viewer.entities.removeAll();
         this.viewer.imageryLayers.removeAll(true);
         this.viewer.destroy();
     },
 }
 export default cesiumInit;