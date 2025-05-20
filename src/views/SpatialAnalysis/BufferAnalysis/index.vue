<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div>  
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
    getCamera() {
      console.log(pickCamera(cesiumInit.viewer.scene));
    }
  }
};
</script> 