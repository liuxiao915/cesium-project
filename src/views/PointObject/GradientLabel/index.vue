<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div>
    <!-- <div class="panel">
      <div class="panel-body">
        <button @click="clickEvent">视角</button> 
      </div> 
    </div> -->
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
    clickEvent() {
      console.log(pickCamera(cesiumInit.viewer.scene));
    }, 
  }
};
</script>

  