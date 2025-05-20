2<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div> 
    <div class="panel">
      <div class="panel-header">场景出图</div>
      <div class="panel-body" id="dd">
        <button @click="downLoad1()">下载场景出图</button>
        <button @click="downLoad2()">下载场景缩略图</button>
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
    downLoad1() {
      cesiumInit.downLoad1();
    },

    downLoad2() {
       cesiumInit.downLoad2(); 
    }
  }
};
</script>