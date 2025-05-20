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
             shouldAnimate: true,
             terrainProvider: new Cesium.ArcGISTiledElevationTerrainProvider({
                 url: 'https://elevation3d.arcgis.com/arcgis/rest/services/WorldElevation3D/Terrain3D/ImageServer',
             }),
             imageryProvider: new Cesium.UrlTemplateImageryProvider({
                 url: "https://webst02.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}"
             }),
             terrainExaggeration: 3, //地形夸张系数 
         });
         this.viewer.scene.globe.depthTestAgainstTerrain = false; //默认为false  
         this.viewer.animation.container.style.visibility = 'hidden'; // 不显示动画控件 
     },

     setView() {
         let flyToOpts = {
             destination: {
                 x: -1135832.2500233247,
                 y: 5482646.852955472,
                 z: 3124157.6677550175
             },
             orientation: {
                 heading: 0.9231787775159015,
                 pitch: -0.409062086563442,
                 roll: 0.002490493263910487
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