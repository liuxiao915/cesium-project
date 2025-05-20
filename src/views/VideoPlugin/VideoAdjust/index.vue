<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div> 
    <div class="panel">
      <div class="panel-header">视频贴图参数调整</div>
      <div class="panel-body">
        <el-form ref="form" :model="form" label-width="90px">
          <el-form-item label="视频角度">
            <el-slider
              v-model="form.stRotation"
              :show-tooltip="false"
              @input="valueChange"
              :min="0"
              :max="360"
            ></el-slider>
          </el-form-item>
        </el-form>

        <div>
          <button @click="getParams">获取参数</button>
        </div> 
        <div class="tip-item">拖动滑块进行材质方向调整，点击面对象编辑节点，点击“获取参数”按钮打印调整后的参数。</div>
      </div>
    </div>

    <div class="video-container">
      <video
        id="video"
        muted="muted"
        width="636"
        height="432"
        src="static/lukou.mp4"
        autoplay="autoplay"
        loop
      ></video>
    </div>
  </div>
</template>

<script> 
import cesiumInit from "./gis3d.js";
export default {  
  data() {
    return {
      form: {
        stRotation: 0
      }
    };
  },

  mounted() {
    cesiumInit.init("cesium-container");
  },

  beforeDestroy() {
    cesiumInit.destroy();
  },

  methods: { 
    valueChange() {
      cesiumInit.updateStRotation(this.form.stRotation);
    },

    getParams() {
      this.form.positions = cesiumInit.getPositions();
      console.log(this.form);
      this.$message.success("参数已打印到控制台");
    },

    clear() {
      cesiumInit.clear();
    }
  }
};
</script>
 

<style   scoped>
.panel-body {
  width: 300px;
}

.panel-body /deep/ .el-form-item__label {
  color: #edeeee;
  line-height: 40px;
}

.panel-body /deep/ .el-radio {
  color: #edeeee;
}

.video-container {
  position: absolute;
  right: 10px;
  top: 70px;
}
</style>