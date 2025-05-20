2<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div> 
    <div class="panel">
      <div class="panel-header">鼠标提示信息</div>
      <div class="panel-body">鼠标移动到实体上查看信息提示</div>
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
  }
};
</script>