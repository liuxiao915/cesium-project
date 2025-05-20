<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div>
    <div class="panel">
      <div class="panel-header">rtmp视频播放窗口</div>
      <div class="panel-body">
        <div class="tip-item">点击场景中的监控图标即可播放</div>
        <br /> 
        <div class="tip-item">谷歌最新版已禁用flash，所以播放无效</div>
        <div class="tip-item">该实例需单独运行，需要请联系我</div>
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

  methods: {}
};
</script>

 