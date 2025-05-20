<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div>
    <div class="panel">
      <div class="panel-header">底图卷帘对比</div>
      <div class="panel-body">
        <button @click="openSplit">开启对比</button>
        <button @click="closeSplit">关闭对比</button>
        <!-- <button @click="getCamera">视角</button>  -->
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
    getCamera() {
      console.log(pickCamera(cesiumInit.viewer.scene));
    },

    closeSplit() {
      cesiumInit.removeSplitLayer();
    },

    openSplit() {
      cesiumInit.addSplitLayer();
    }
  }
};
</script> 

<style    >
.cesium-image-layer-split {
    position: absolute;
    left: 50%;
    top: 0px;
    background-color: #d3d3d3;
    width: 5px;
    height: 100%;
    z-index: 9999;
}

.cesium-image-layer-split:hover {
    cursor: ew-resize;
}
</style>