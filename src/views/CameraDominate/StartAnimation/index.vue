<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div> 
  </div>
</template>

<script>
import cesiumInit from "./gis3d";

export default { 
  mounted() {
    cesiumInit.init("cesium-container"); 
  },

  methods: {
    
  },

  beforeDestroy() {
    cesiumInit.destroy();
  }
};
</script>

<style scoped>
.panel-body {
  width: 300px;
}

.panel-body /deep/ .el-form-item__label {
  color: #edeeee;
  line-height: 40px;
}
</style>
 