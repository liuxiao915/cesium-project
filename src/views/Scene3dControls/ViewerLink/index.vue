<template>
  <div class="app-wrapp">
    <div class="cesium-container">
      <div id="cesium-container1"></div>
      <div id="cesium-container2"></div>
    </div>
    <div class="panel">
      <div class="panel-body">
        <el-form ref="form" :model="form" label-width="80px">
          <el-form-item label="开启同步">
            <el-switch v-model="form.isActivate" @change="change"></el-switch>
          </el-form-item>
        </el-form>

        <!-- <button @click="pickCamera">视角</button> -->
      </div>
    </div>
  </div>
</template>

<script>
import cesiumInit from "./gis3d.js";
import "@/js/XT3dPlugin/SceneControl.js";

export default {
  data() {
    return {
      form: {
        isActivate: false
      }
    };
  },

  mounted() {
    cesiumInit.initViewer1("cesium-container1");
    cesiumInit.initViewer2("cesium-container2");

    cesiumInit.viewerLink = new xt3d.SceneControl.ViewerLink(
      cesiumInit.viewer1,
      cesiumInit.viewer2
    );

    cesiumInit.setView();
  },

  beforeDestroy() {
    cesiumInit.destroy();
  },

  methods: {
    change() {
      this.form.isActivate
        ? cesiumInit.viewerLink.activate()
        : cesiumInit.viewerLink.deactivate();
    },

    pickCamera() {
      console.log(pickCamera(cesiumInit.viewer1.scene));
    }
  }
};
</script>

<style  scoped>
.cesium-container {
  display: flex;
}

.cesium-container div {
  width: 50%;
}

.panel-body /deep/ .el-form-item__label {
  color: white;
}

#cesium-container2 {
  border-left: 1px solid white;
}
</style>

 