<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div> 
    <!-- <div class="panel">
      <div class="panel-header">动态水面效果</div>
      <div class="panel-body">  
        <button @click="drawActivate('Polygon')">新增水面</button>
        <button @click="clear">清空</button>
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
    drawActivate(type) {
      cesiumInit.drawActivate(type);
    },

    clear() {
      cesiumInit.clear();
    }
  }
};
</script>

 