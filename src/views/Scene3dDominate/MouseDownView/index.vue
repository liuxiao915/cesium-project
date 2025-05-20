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
    
    
  }
};
</script>
<style  scoped>
/* #cesium-container {
  background: url("../../../static/images/backGroundImg.jpg");
  background-size: cover; 
  margin: 0
} */

</style>
 