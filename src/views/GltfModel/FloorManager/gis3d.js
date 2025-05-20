 import "@/js/XT3dPlugin/GltfModel.js"

 let cesiumInit = {
     init(el) {
         this.initViewer(el);

         let position = Cesium.Cartesian3.fromDegrees(117.220897, 31.833569, 0);

         this.floorM = new xt3d.GltfModel.FloorManager(this.viewer, position, {
             url: "http://data.mars3d.cn/gltf/mars/floor/floor.glb",
             heading: 100,
             topUrl: "http://data.mars3d.cn/gltf/mars/floor/top.glb", // 楼顶的模型
             count: 9, // 总层数（不含楼顶）
             spacing: 3 // 每层层高,单位:米
         });
         this.setView();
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
             imageryProvider: new Cesium.ArcGisMapServerImageryProvider({
                 url: "https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer"
             })
         });
         this.viewer.scene.globe.depthTestAgainstTerrain = true;
     },

     //设置视角
     setView() {
         let flyToOpts = {
             destination: {
                 x: -2481036.87502368,
                 y: 4823262.975967688,
                 z: 3344695.295366472
             },
             orientation: {
                 heading: 0.1125170896340606,
                 pitch: -0.49591236958988194,
                 roll: 0.0003842833485672159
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