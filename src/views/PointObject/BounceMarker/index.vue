<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div>
    <div class="panel">
      <div class="panel-header">弹跳点动画（billboard）</div>
      <div class="panel-body">
        <!-- <button @click="pickCamera">视角</button> -->
        <button @click="reload">加载</button>
        <div class="tip-item">点击图标进行弹跳</div>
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
    pickCamera() {
      console.log(pickCamera(cesiumInit.viewer.scene));
    },

    reload() {
      cesiumInit.reload();
    }
  }
};
</script>

 