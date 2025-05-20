<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div>
    <div class="panel">
      <div class="panel-body">
        <el-form ref="form"  label-width="50px">
          <el-form-item label="启用">
            <el-switch v-model="effectEnable" @change="chkEnable"></el-switch>
          </el-form-item>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script>
import cesiumInit from "./gis3d.js";

export default {
  data() {
    return {
      effectEnable: true
    };
  },
  mounted() {
    cesiumInit.init("cesium-container");
  },

  beforeDestroy() {
    cesiumInit.destroy();
  },

  methods: {
    chkEnable() {
      cesiumInit.blackAndWhiteEffect.enabled = this.effectEnable;
    }
  }
};
</script>

<style   scoped>
.panel-body /deep/ .el-form-item__label {
  color: #f3f6fb;
}
</style>
 
 