 import "@/js/XT3dPlugin/WallObject"

 let cesiumInit = {
     init(el) {
         this.initViewer(el);
         this.addWallPrimitives();


         new Cesium.ScreenSpaceEventHandler(this.viewer.scene.canvas).setInputAction(e => {
             this.viewer._element.style.cursor = 'default';
             let position = this.viewer.scene.pickPosition(e.position);
             if (!position) {
                 position = this.viewer.scene.camera.pickEllipsoid(e.position, this.viewer.scene.globe.ellipsoid);
             }
             if (!position) return;
             const c = Cesium.Cartographic.fromCartesian(position);
             // console.log([
             //     Cesium.Math.toDegrees(c.longitude),
             //     Cesium.Math.toDegrees(c.latitude),
             //     c.height
             // ]);
             console.log(pickCamera(this.viewer.scene))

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
             imageryProvider: new Cesium.UrlTemplateImageryProvider({
                 url: appConfig.imageryProvider
                // url: "https://a.tiles.mapbox.com/v4/mapbox.satellite/{z}/{x}/{y}.png?access_token=pk.eyJ1IjoibWFyc2dpcyIsImEiOiJja2Fod2xlanIwNjJzMnhvMXBkMnNqcjVpIn0.WnxikCaN2KV_zn9tLZO77A"
             })
         });

         this.viewer.scene.fxaa = true;
         this.viewer.scene.postProcessStages.fxaa.enabled = true;
     },

     addWallPrimitives() {
         let position = Cesium.Cartesian3.fromDegrees(108, 32, 50);
         let primitive = new xt3d.WallObject.CircleDiffWallPrimitive(position, {
             radius: 1000,
             slips: 128,
             speed: 20,
             wallHeight: 600,
             wallColor: Cesium.Color.AQUA
         });
         this.viewer.scene.primitives.add(primitive);


         position = Cesium.Cartesian3.fromDegrees(108, 32.01, 50);
         primitive = new xt3d.WallObject.CircleDiffWallPrimitive(position, {
             radius: 1000,
             wallHeight: 600,
             slips: 128,
             speed: 20,
             wallColor: Cesium.Color.YELLOW
         });
         this.viewer.scene.primitives.add(primitive);


         position = Cesium.Cartesian3.fromDegrees(108.01, 32.005, 50);
         primitive = new xt3d.WallObject.CircleDiffWallPrimitive(position, {
             radius: 1000,
             wallHeight: 600,
             slips: 128,
             speed: 20,
             wallColor: Cesium.Color.YELLOW
         });
         this.viewer.scene.primitives.add(primitive);

         this.viewer.entities.add({
             position: position,
             point: {
                 pixelSize: 20,
                 color: Cesium.Color.RED
             }
         })
         this.viewer.flyTo(this.viewer.entities)
     },



     //设置视角
     setView() {
         let flyToOpts = {
             destination: {
                 x: -1629090.923831046,
                 y: 4994591.221055471,
                 z: 3605273.2602707683
             },
             orientation: {
                 heading: 1.6180585070348936,
                 pitch: -0.6145180260926537,
                 roll: 6.283185036160998
             },
             duration: 3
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