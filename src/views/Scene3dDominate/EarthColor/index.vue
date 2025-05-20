<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div>
    <div class="panel">
      <div class="panel-body">
        <!-- <button @click="clickEvent">视角</button> -->
        <div style="margin:4px 0px">
          <button @click="changeColor">换个颜色</button>
          <button @click="randomColor">随机颜色</button>
        </div>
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
    clickEvent() {
      console.log(pickCamera(cesiumInit.viewer.scene));
    },

    changeColor() {
      cesiumInit.changeColor();
    },

    randomColor() {
      cesiumInit.randomColor();
    }
  }
};
</script>

<style  scoped>
.panel-body {
  min-width: 220px;
  padding: 0px 20px;
}
</style>

 