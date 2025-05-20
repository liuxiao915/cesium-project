 let cesiumInit = {
     init(el) {
         this.initViewer(el);
         this.setView();
     },

     //初始化viewer
     initViewer(el) {
         this.viewer = new Cesium.Viewer(el, {
             infoBox: false,
             selectionIndicator: false,
             navigation: false,
             animation: true,
             timeline: false,
             baseLayerPicker: false,
             geocoder: false,
             homeButton: false,
             sceneModePicker: false,
             navigationHelpButton: false,
             shouldAnimate: false,
             imageryProvider: new Cesium.ArcGisMapServerImageryProvider({
                 url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer'
             })
         });

         this.viewer.scene.globe.enableLighting = true;
         this.viewer.shadows = true
         this.viewer.clock.multiplier = 1000;
         this.viewer.animation.container.style.visibility = 'hidden'; // 不显示动画控件  
         //高版本不会自动运行
         let viewModel = this.viewer.animation.viewModel;
         viewModel.pauseViewModel.command();
     },

     //设置初始视角
     setView() {
         let flyToOpts = {
             destination: {
                 x: -9641559.342687324,
                 y: 26950515.089225728,
                 z: 15060468.763533479
             },
             orientation: {
                 heading: 0.023188642391466452,
                 pitch: -1.5689566093103768,
                 roll: 0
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