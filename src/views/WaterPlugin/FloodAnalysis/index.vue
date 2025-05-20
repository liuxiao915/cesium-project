<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div>
    <div class="panel">
      <div class="panel-header">淹没效果</div>
      <div class="panel-body">
        <!-- <button @click="pickCamera">视角</button> -->
        <button @click="start">开始</button>
      </div>
    </div>
  </div>
</template>

<script>
import cesiumInit from "./gis3d.js";

export default { 
  mounted() {
    cesiumInit.init("cesium-container"); 
  },

  beforeDestroy() {
    cesiumInit.destroy();
  },

  methods: {
    start() {  
      cesiumInit.floodAnalysis.start( );
    }, 

    pickCamera() {
      console.log(pickCamera(cesiumInit.viewer.scene));
    }
  }
};
</script>
 