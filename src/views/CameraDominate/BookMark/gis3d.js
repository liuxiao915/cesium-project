 import "@/js/XT3dPlugin/CameraDominate.js"

 let cesiumInit = {
     init(el) {
         this.initViewer(el);
         this.setView();

         let bookmarkList = []; //如果已有书签列表
         this.bookmarkManager = new xt3d.CameraDominate.BookmarkManager(this.viewer, bookmarkList);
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
             imageryProvider: new Cesium.UrlTemplateImageryProvider({
                 url: appConfig.imageryProvider
                // url: "https://a.tiles.mapbox.com/v4/mapbox.satellite/{z}/{x}/{y}.png?access_token=pk.eyJ1IjoibWFyc2dpcyIsImEiOiJja2Fod2xlanIwNjJzMnhvMXBkMnNqcjVpIn0.WnxikCaN2KV_zn9tLZO77A"
             }),
             contextOptions: {
                 webgl: {
                     alpha: true,
                     depth: false,
                     stencil: true,
                     antialias: true,
                     premultipliedAlpha: true,
                     preserveDrawingBuffer: true,
                     failIfMajorPerformanceCaveat: true
                 },
                 allowTextureFilterAnisotropic: true
             }
         });

     },

     //设置视角
     setView() {
         this.defaultView = {
             destination: {
                 x: -1786421.197370212,
                 y: 5501661.313181829,
                 z: 2680487.898044998
             },
             orientation: {
                 heading: 2.374363218526797,
                 pitch: -0.47583562533664026,
                 roll: 0.0020031393509505335
             },
             duration: 1
         };
         this.viewer.scene.camera.setView(this.defaultView);
     },

     destroy() {
         this.viewer.entities.removeAll();
         this.viewer.imageryLayers.removeAll(true);
         this.viewer.destroy();
     },
 }
 export default cesiumInit;