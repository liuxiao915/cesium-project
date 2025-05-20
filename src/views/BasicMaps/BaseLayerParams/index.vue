<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div>
    <div class="panel">
      <div class="panel-header">底图参数调整</div>
      <div class="panel-body">
        <span>alpha：{{alpha}}</span>
        <el-slider
          v-model="alpha"
          :step="0.02"
          :show-tooltip="true"
          @input="valueChange"
          :min="0"
          :max="1"
        ></el-slider>

        <span>nightAlpha：{{nightAlpha}}</span>
        <el-slider
          v-model="nightAlpha"
          :step="0.02"
          :show-tooltip="true"
          @input="valueChange"
          :min="0"
          :max="1"
        ></el-slider>
        <span>dayAlpha：{{dayAlpha}}</span>
        <el-slider
          v-model="dayAlpha"
          :show-tooltip="true"
          @input="valueChange"
          :min="0"
          :max="1"
          :step="0.02"
        ></el-slider>
        <span>brightness：{{brightness}}</span>
        <el-slider
          v-model="brightness"
          :show-tooltip="true"
          @input="valueChange"
          :min="0"
          :max="1"
          :step="0.02"
        ></el-slider>
        <span>contrast：{{contrast}}</span>
        <el-slider
          v-model="contrast"
          :step="0.02"
          :show-tooltip="true"
          @input="valueChange"
          :min="0"
          :max="1"
        ></el-slider>

        <span>hue：{{hue}}</span>
        <el-slider
          v-model="hue"
          :step="0.02"
          :show-tooltip="true"
          @input="valueChange"
          :min="0"
          :max="1"
        ></el-slider>

        <span>saturation：{{saturation}}</span>
        <el-slider
          v-model="saturation"
          :step="0.02"
          :show-tooltip="true"
          @input="valueChange"
          :min="0"
          :max="1"
        ></el-slider>

        <span>gamma：{{gamma}}</span>
        <el-slider
          v-model="gamma"
          :step="0.02"
          :show-tooltip="true"
          @input="valueChange"
          :min="0"
          :max="1"
        ></el-slider>
      </div>
    </div>
  </div>
</template>

<script>
import cesiumInit from "./gis3d.js"

export default { 
  data() {
    return {
      alpha: 1,
      nightAlpha: 1,
      dayAlpha: 1,
      brightness: 1,
      contrast: 1,
      hue: 0.1,
      saturation: 1,
      gamma: 0.24
    };
  },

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

    valueChange() {
      cesiumInit.baseLayer.alpha = this.alpha;
      cesiumInit.baseLayer.nightAlpha = this.nightAlpha;
      cesiumInit.baseLayer.dayAlpha = this.dayAlpha;
      cesiumInit.baseLayer.brightness = this.brightness;
      cesiumInit.baseLayer.contrast = this.contrast;
      cesiumInit.baseLayer.hue = this.hue;
      cesiumInit.baseLayer.saturation = this.saturation;
      cesiumInit.baseLayer.gamma = this.gamma;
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

 