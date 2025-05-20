<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div>
    <div class="panel">
      <div class="panel-header">百度地图</div>
      <div class="panel-body">
        <!-- <button @click="pickCamera">视角</button> -->
        <button @click="mapClick('vec')">矢量</button>
        <button @click="mapClick('img_d')">影像</button>
        <button @click="mapClick('img_z')">路网</button>
        <button @click="mapClick('custom')">自定义样式</button>
        <button @click="mapClick('time')">实时路况</button>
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
    mapClick(layer) {
      cesiumInit.changeBaseMap(layer);
    }
  }
};
</script> 

 