export default class {
    constructor(viewer, options) {
        this.viewer = viewer;
        this.opts = options;
    }

    activate() {
        let opts = this.opts || {};

        var that = this;
        var viewer = this.viewer;

        var view = opts.center || this.getCameraView(this.viewer); //默认为原始视角

        this._isFlyAnimation = true;
        viewer.camera.setView({
            destination: Cesium.Cartesian3.fromDegrees(-85.16, 13.71, 23000000.0)
        });
        viewer.camera.flyTo({
            destination: Cesium.Cartesian3.fromDegrees(view.x, view.y, 23000000.0),
            duration: opts.duration1 || 2,
            easingFunction: Cesium.EasingFunction.LINEAR_NONE,
            complete: function complete() {
                var z = Cesium.defaultValue(view.z, 90000);
                if (z < 200000 && view.pitch != -90) {
                    z = z * 1.2 + 8000;
                    viewer.camera.flyTo({
                        destination: Cesium.Cartesian3.fromDegrees(view.x, view.y, z),
                        duration: opts.duration2 || 2,
                        easingFunction: opts.easingFunction2,
                        complete: function complete() {
                            that.centerAt(view, {
                                duration: opts.duration3 || 2,
                                easingFunction: opts.easingFunction3,
                                complete: function complete() {
                                    that._isFlyAnimation = false;
                                    if (opts.callback) opts.callback();
                                }
                            });
                        }
                    });
                } else {
                    that.centerAt(view, {
                        duration: opts.duration3 || 2,
                        easingFunction: opts.easingFunction3,
                        complete: function complete() {
                            that._isFlyAnimation = false;
                            if (opts.callback) opts.callback();
                        }
                    });
                }
            }
        });
    }

    getCameraView(viewer) {
        var camera = viewer.camera;
        var position = camera.positionCartographic;

        var bookmark = {};
        bookmark.y = Cesium.Math.toDegrees(position.latitude);
        bookmark.x = Cesium.Math.toDegrees(position.longitude);
        bookmark.z = position.height;
        bookmark.heading = Cesium.Math.toDegrees(camera.heading || 0) % 360;
        bookmark.pitch = Cesium.Math.toDegrees(camera.pitch || 0) % 360;
        bookmark.roll = Cesium.Math.toDegrees(camera.roll || 0) % 360;
        return bookmark;
    }

    centerAt(centeropt, options) {
        if (options == null) options = {};
        if (centeropt == null) {
            //让镜头飞行（动画）到配置默认区域 
            options.isWgs84 = true;
            centeropt = this.config.extent || this.config.center;
        }
        if (centeropt == null) return;

        var optsClone = {};
        for (var key in options) {
            optsClone[key] = options[key];
        }

        if (centeropt.xmin && centeropt.xmax && centeropt.ymin && centeropt.ymax) {
            //使用extent配置，相机可视范围
            var xmin = centeropt.xmin;
            var xmax = centeropt.xmax;
            var ymin = centeropt.ymin;
            var ymax = centeropt.ymax;

            //方法1：绑定范围 （存在区域在地形下的情况，极端示例在珠峰测试）
            // optsClone.destination = Cesium.Rectangle.fromDegrees(xmin, ymin, xmax, ymax);

            //方法2：(计算矩形边长+高度后定位)
            var centerx = (xmin + xmax) / 2;
            var centery = (ymin + ymax) / 2;
            //求矩形最大边的边长
            var recta = Cesium.Rectangle.fromDegrees(xmin, ymin, xmax, ymax);
            var granularity = Math.max(recta.height, recta.width);
            var len = Cesium.Math.chordLength(granularity, this.viewer.scene.globe.ellipsoid.maximumRadius);
            //求高度
            var height = Cesium.defaultValue(centeropt.height, 0);
            if (height == 0) {
                height = point.getSurfaceHeight(this.viewer.scene, Cesium.Cartesian3.fromDegrees(centerx, centery));
            }

            optsClone.destination = Cesium.Cartesian3.fromDegrees(centerx, centery, len + height); //经度、纬度、高度 
            optsClone.orientation = {
                heading: Cesium.Math.toRadians(Cesium.defaultValue(centeropt.heading, 0)), //绕垂直于地心的轴旋转
                pitch: Cesium.Math.toRadians(Cesium.defaultValue(centeropt.pitch, -90)), //绕纬度线旋转
                roll: Cesium.Math.toRadians(Cesium.defaultValue(centeropt.roll, 0)) //绕经度线旋转
            };
            //方法2   end 

            this.viewer.camera.flyTo(optsClone);
        } else {
            //存在hpr，为相机定位的方式 

            var height = Cesium.defaultValue(optsClone.minz, 2500);
            if (this.viewer.camera.positionCartographic.height < height) height = this.viewer.camera.positionCartographic.height;
            if (centeropt.z != null && centeropt.z != 0) height = centeropt.z;

            optsClone.destination = Cesium.Cartesian3.fromDegrees(centeropt.x, centeropt.y, height); //经度、纬度、高度 
            optsClone.orientation = {
                heading: Cesium.Math.toRadians(Cesium.defaultValue(centeropt.heading, 0)), //绕垂直于地心的轴旋转
                pitch: Cesium.Math.toRadians(Cesium.defaultValue(centeropt.pitch, -90)), //绕纬度线旋转
                roll: Cesium.Math.toRadians(Cesium.defaultValue(centeropt.roll, 0)) //绕经度线旋转
            };
            this.viewer.camera.flyTo(optsClone);
        }
    }

    deactivate() {
        this.viewer.camera.cancelFlight(); //取消飞行 
    }
}