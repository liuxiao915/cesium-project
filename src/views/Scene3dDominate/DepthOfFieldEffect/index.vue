<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div>
    <div class="panel">
      <div class="panel-body">
        <el-form ref="form" label-width="50px">
          <el-form-item label="启用">
            <el-switch v-model="effectEnable" @change="chkEnable"></el-switch>
          </el-form-item>
          <el-form-item label="焦距">
            <el-slider v-model="form.focalDistance" @input="valueChange" :min="0" :max="500"></el-slider>
          </el-form-item>
          <el-form-item label="增量">
            <el-slider v-model="form.delta" @input="valueChange" :min="0.1" :max="2" :step="0.01"></el-slider>
          </el-form-item>
          <el-form-item label="Sigma">
            <el-slider
              v-model="form.sigma"
              :show-tooltip="true"
              @input="valueChange"
              :min="0.5"
              :max="5"
              :step="0.01"
            ></el-slider>
          </el-form-item>
          <el-form-item label="步长">
            <el-slider v-model="form.stepSize" @input="valueChange" :min="0" :max="7" :step="0.01"></el-slider>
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
      effectEnable: true,
      form: {}
    };
  },
  mounted() {
    cesiumInit.init("cesium-container");
    this.form = cesiumInit.depthOfFieldEffect.getStyle();
  },

  beforeDestroy() {
    cesiumInit.destroy();
  },

  methods: {
    valueChange() {
      cesiumInit.depthOfFieldEffect.updateStyle(this.form);
    },
    chkEnable() {
      cesiumInit.depthOfFieldEffect.enabled = this.effectEnable;
    }
  }
};
</script>

<style   scoped>
.panel-body /deep/ .el-form-item__label {
  color: #f3f6fb;
}
</style>
 
 