<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div>
    <div class="panel">
      <div class="panel-header">可视域分析</div>
      <div class="panel-body">
        <div>
          <button @click="addViewShed">添加视域</button>
          <button @click="removeViewShed">清除视域</button>
        </div>

        <div class="tip-item">点击“添加视域”按钮后在场景中点击两个点添加视域</div>
        <div>
          <button @click="flyTo1">山区</button>
          <button @click="flyTo2">模型</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import cesiumInit from "./gis3d.js";

export default {
  data() {
    return {};
  },

  mounted() {
    cesiumInit.init("cesium-container");
  },

  beforeDestroy() {
    cesiumInit.destroy();
  },

  methods: {
    addViewShed() {
      cesiumInit.addViewShed();
      console.log(pickCamera(cesiumInit.viewer.scene));
    },

    removeViewShed() {
      cesiumInit.removeViewShed();
    },

    flyTo1() {
      cesiumInit.flyToMountain();
    },

    flyTo2() {
      cesiumInit.flyToBuilding();
    }
  }
};
</script> 