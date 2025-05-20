<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div> 
    <div class="panel">
      <div class="panel-header">位置信息状态栏控件</div>
      <div class="panel-body">
        <button @click="show">显示</button>
        <button @click="hide">隐藏</button> 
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
    show() {
      cesiumInit.pInfoStatusBar.show();
    },
    hide() {
      cesiumInit.pInfoStatusBar.hide();
    }
  }
};
</script>
 