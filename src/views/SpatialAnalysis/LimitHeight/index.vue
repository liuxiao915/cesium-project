<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div>
    <div class="panel">
      <div class="panel-header">限高分析</div>
      <div class="panel-body">
        <!-- <button @click="pickCamera">视角</button> -->
        <el-form ref="form" label-width="60px" label-position="left" size="mini">
          <el-form-item label="高度">
            <el-slider
              v-model="height"
              :show-tooltip="true"
              @input="valueChange"
              :min="20"
              :step="0.5"
              :max="1000"
            ></el-slider>
          </el-form-item> 
          <label>当前高度：{{height}}</label>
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
      height: 60
    };
  },

  mounted() {
    cesiumInit.init("cesium-container");
  },

  beforeDestroy() {
    cesiumInit.destroy();
  },

  methods: {
    pickCamera() {
      console.log(pickCamera(cesiumInit.viewer.scene));
    },

    valueChange() {
      if (!cesiumInit.limitHeight) return;
      cesiumInit.limitHeight.setHeight(this.height);
    }
  }
};
</script>
 

 <style   scoped>
.panel-body /deep/ .el-form-item__label {
  color: #edeeee;
  line-height: 40px;
}
</style>