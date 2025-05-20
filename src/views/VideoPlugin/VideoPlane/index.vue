<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div>
    <div class="panel">
      <div class="panel-body">
        <!-- <button @click="changeColor">换色</button> -->

        <video
          id="video"
          muted="muted"
          width="300"
          height="180"
          src="static/lukou.mp4"
          autoplay="autoplay"
          loop
        ></video>

        <el-form ref="form" :model="form" label-width="80px" label-position="left" size="mini">
          <el-form-item label="heading">
            <el-slider
              v-model="form.rotation.heading"
              :show-tooltip="true"
              @input="valueChange"
              :min="0"
              :step="1"
              :max="360"
            ></el-slider>
          </el-form-item>
          <el-form-item label="pitch">
            <el-slider
              v-model="form.rotation.pitch"
              :show-tooltip="true"
              @input="valueChange"
              :min="0"
              :step="1"
              :max="360"
            ></el-slider>
          </el-form-item>
          <el-form-item label="roll">
            <el-slider
              v-model="form.rotation.roll"
              :show-tooltip="true"
              @input="valueChange"
              :min="0"
              :step="1"
              :max="360"
            ></el-slider>
          </el-form-item>
          <el-form-item label="夹角">
            <el-slider
              v-model="form.fov"
              :show-tooltip="true"
              @input="valueChange"
              :min="0"
              :step="1"
              :max="90"
            ></el-slider>
          </el-form-item>

          <el-form-item label="视频角度">
            <el-slider
              v-model="form.stRotation"
              :show-tooltip="true"
              @input="valueChange"
              :min="0"
              :step="1"
              :max="360"
            ></el-slider>
          </el-form-item>

          <el-form-item label="投影线">
            <el-switch
              v-model="form.debugFrustum"
              @change="valueChange"
              active-color="#13ce66"
              inactive-color="#ff4949"
            ></el-switch>
          </el-form-item>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script>
import cesiumInit from "./gis3d";

export default {
  data() {
    return {
      form: {
        rotation: {
          heading: 0,
          pitch: 0,
          roll: 0
        }
      }
    };
  },

  mounted() {
    cesiumInit.init("cesium-container");
    this.form = cesiumInit.videoPlane.getStyle();
  },

  methods: {
    valueChange() {
      if (!cesiumInit.videoPlane) return;

      cesiumInit.videoPlane.updateStyle(this.form);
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
 