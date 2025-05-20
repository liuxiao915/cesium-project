<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div>
    <div class="panel">
      <div class="panel-header">图表窗口</div>
      <div class="panel-body">
        <button @click="setChartType(1)">柱状图</button>
        <button @click="setChartType(0)">饼图</button>
        <div class="tip-item">
          <button @click="moreChart">更多图表类型</button>
        </div>
      </div>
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
    clickEvent() {
      console.log(pickCamera(cesiumInit.viewer.scene));
    },

    setChartType(type) {
      cesiumInit.chartType = type;
      cesiumInit.closeWindow();
    },

    moreChart() {
      window.open("https://www.highcharts.com.cn/docs/chart-types");
    }
  }
};
</script>
 