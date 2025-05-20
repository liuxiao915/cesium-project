<template>
  <div class="app-wrapp">
    <div class="map-container">
      <div class="ol-map-container" id="ol-map-container"></div>
      <div class="cesium-container" id="cesium-container"></div>
    </div>
  </div>
</template>

<script>
//依赖于ol 所有全局引入ol
import * as ol from "../../../../static/lib/ol6.1/ol.js";
window.ol = ol;
import "../../../../static/lib/ol6.1/ol.css";

import cesiumInit from "./gis3d";

export default {
  mounted() {
    cesiumInit.init("cesium-container", "ol-map-container");
  },

  beforeDestroy() {
    cesiumInit.destroy();
  },

  methods: {}
};
</script> 

<style   scoped>
.map-container {
  height: 100%;
  width: 100%;
  display: flex;
}
.cesium-container {
  width: 50%;
}
.ol-map-container {
  width: 50%;
  height: 100%;
}
</style>