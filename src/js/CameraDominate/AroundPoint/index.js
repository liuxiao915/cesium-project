//四周旋转 
export default class {
    constructor(viewer, totalTime) {
        this.viewer = viewer;
        this.totalTime = totalTime || 60; //totalTime：给定飞行一周所需时间(单位 秒)
    }

    //开始旋转
    activate() {
        if (this.isStart) this.deactivate();
        let viewer = this.viewer;
        this.angle = 360 / this.totalTime;

        this.time = viewer.clock.currentTime.clone();
        this.heading = viewer.camera.heading; // 相机的当前heading
        this.pitch = viewer.camera.pitch;

        this.viewer.clock.shouldAnimate = true;
        this.viewer.clock.onTick.addEventListener(this.clock_onTickHandler, this);
        this.isStart = true;
    }

    clock_onTickHandler() {
        // 当前已经过去的时间，单位s
        var delTime = Cesium.JulianDate.secondsDifference(this.viewer.clock.currentTime, this.time);
        var heading = Cesium.Math.toRadians(delTime * this.angle) + this.heading;
        this.viewer.scene.camera.setView({
            orientation: {
                heading: heading,
                pitch: this.pitch
            }
        });
    }

    //结束旋转
    deactivate() {
        if (!this.isStart) return;
        this.viewer.clock.onTick.removeEventListener(this.clock_onTickHandler, this);
        this.isStart = false;
    }
}