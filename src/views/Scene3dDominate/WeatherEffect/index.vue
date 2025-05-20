<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div> 
    <div class="panel">
      <div class="panel-header">Cesium天气效果</div>
      <div class="panel-body">
        <div class="tip-item">
          <button @click="openSnow">雪天</button>
          <button @click="openRain">雨天</button>
          <button @click="openFog">雾天</button>
          <button @click="close">关闭</button>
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
    //雪天
    openSnow() {
      cesiumInit.openSnow();
    },

    //雨天
    openRain() {
      cesiumInit.openRain();
    },

    //雾天
    openFog() {
      cesiumInit.openFog();
    },

    //关闭
    close() {
      cesiumInit.close();
     //  console.log(pickCamera(cesiumInit.viewer.scene))
    }
  }
};
</script>
 