<template>
  <div class="app-wrapp">
    <div class="cesium-container" id="cesium-container"></div>
    <div class="panel">
      <div class="panel-body">
        <button @click="openAll">展开</button>
        <button @click="mergeAll">合并</button>
        <button @click="reset">还原</button>
        <br />楼层显示
        <br />
        <button v-for="item in 9" :key="item" @click="showFloor(item)">{{item}}层</button>
         <button @click="showFloor(10)">楼顶</button>
      </div>
    </div>
  </div>
</template>

<script>
import cesiumInit from "./gis3d";
export default {
  mounted() {
    cesiumInit.init("cesium-container");
  },

  methods: {
    openAll() {
      cesiumInit.floorM.openAll(2);
    },

    mergeAll() {
      cesiumInit.floorM.mergeAll();
    },

    reset() {
      cesiumInit.floorM.reset();
    },

    showFloor(n) {
      cesiumInit.floorM.showFloor(n);

      console.log(pickCamera(cesiumInit.viewer.scene))
    }, 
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
 