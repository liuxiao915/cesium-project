<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div>
    <div class="panel">
      <div class="panel-body">
        <button @click="setView1">模型</button>
        <button @click="setView2">山地</button>
      </div>
    </div>
  </div>
</template>

<script>
import cesiumInit from "./gis3d";
export default {
  mounted() {
    cesiumInit.init("cesium-container");
  },

  methods: {
    setView1() {
      cesiumInit.setView1();
    },

    setView2() {
      cesiumInit.setView2();
    }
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
 