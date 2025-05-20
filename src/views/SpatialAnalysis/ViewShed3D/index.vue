<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div>
    <div class="panel">
      <div class="panel-header">可视域分析</div>
      <div class="panel-body">
        <!-- <button @click="clickEvent">视角</button> -->
        <div>
          <button @click="addViewShed">添加视域</button>
          <button @click="removeViewShed">清除视域</button>
        </div>
        <div class="tip-item">点击“添加视域”按钮后在场景中点击两个点添加视域</div>
        <div class="tip-item" style="margin-bottom:20px">参数调整</div>
        <span>视域方向</span>
        <el-slider
          v-model="form.viewHeading"
          :step="10"
          :show-tooltip="true"
          @input="valueChange"
          :min="0"
          :max="360"
        ></el-slider>
        <span>水平张角</span>
        <el-slider
          v-model="form.horizontalViewAngle"
          :step="10"
          :show-tooltip="true"
          @input="valueChange"
          :min="1"
          :max="120"
        ></el-slider>
        <!-- <span>垂直张角</span>
        <el-slider
          v-model="form.verticalViewAngle"
          :step="4"
          :show-tooltip="true"
          @input="valueChange"
          :min="10"
          :max="90"
        ></el-slider>-->
        <span>视域距离</span>
        <el-slider
          v-model="form.viewDistance"
          :show-tooltip="true"
          @input="valueChange"
          :min="1"
          :max="1000"
          :step="10"
        ></el-slider>
      </div>
    </div>
  </div>
</template>

<script>
import cesiumInit from "./gis3d.js"; 

export default { 
  data() {
    return {
      form: {
        viewHeading: 0,
        viewDistance: 0,
        horizontalViewAngle: 0,
        verticalViewAngle: 0
      }
    };
  },

  mounted() {
    cesiumInit.init("cesium-container");

    cesiumInit.viewShedDraw.DrawEndEvent.addEventListener(e => {
      this.fiewField = e;
      this.form = e.getStyle(); //添加一个是视域对象到场景中后绑定相关的值
    });
  },

  beforeDestroy() {
    cesiumInit.destroy();
  },

  methods: {
    clickEvent() {
      console.log(pickCamera(cesiumInit.viewer.scene));
    },

    valueChange() {
      if (!this.fiewField) return;
      this.fiewField.updateStyle(this.form);
    },

    addViewShed() {
      if (this.fiewField) {
        this.fiewField.remove();
        this.fiewField = undefined;
      }
      cesiumInit.add();
    },

    removeViewShed() {
      if (this.fiewField) {
        this.fiewField.remove();
        this.fiewField = undefined;
      }
    }
  }
};
</script> 