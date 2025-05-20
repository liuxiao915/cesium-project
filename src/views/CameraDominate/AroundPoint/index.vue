<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div>
    <div class="panel">
      <div class="panel-header">原地四周旋转</div>
      <div class="panel-body">
        <!-- <button @click="pickCamera">视角</button> -->
        <button @click="activate">开始</button>
        <button @click="deactivate">结束</button>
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
    activate() {
      cesiumInit.aroundPoint.activate();
    },

    deactivate() {
      cesiumInit.aroundPoint.deactivate();
       console.log(pickCamera(cesiumInit.viewer.scene));
    },

    pickCamera() {
      console.log(pickCamera(cesiumInit.viewer.scene));
    }
  }
};
</script> 