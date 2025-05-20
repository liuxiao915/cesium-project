<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div> 
  </div>
</template>

<script>
import cesiumInit from "./gis3d"; 
export default { 

  mounted() {
    cesiumInit.init("cesium-container"); 
  }, 

  beforeDestroy() {
    cesiumInit.destroy();
  }
};
</script>
 