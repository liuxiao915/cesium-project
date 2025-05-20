// 圆柱生长动画类
import { generateCirclePoints } from "../../XT3dUtils"

export default class {
    constructor(viewer, position, options) {
        this.viewer = viewer;
        let c = Cesium.Cartographic.fromCartesian(position);
        let lng = Cesium.Math.toDegrees(c.longitude);
        let lat = Cesium.Math.toDegrees(c.latitude);
        this.point = [lng, lat, c.height]; //[x,y,z]
        this.options = options || {};
        this.addEntity();
        if (this.options.label) {
            this.addLabel();
        }
    }


    addEntity() {
        let ps = generateCirclePoints(this.point, this.options.radius || 20);
        let ds = [];
        ps.forEach(p => {
            ds.push(p[0]);
            ds.push(p[1]);
            ds.push(this.point[2] || 0);
        });

        let extrudedHeight = this.point[2] || 0;
        let maxHeight = this.options.height || 200;
        let num = maxHeight / 60;
        this.extrudedPolygonE = this.viewer.entities.add({
            polygon: {
                hierarchy: new Cesium.PolygonHierarchy(Cesium.Cartesian3.fromDegreesArrayHeights(ds)),
                perPositionHeight: true,
                extrudedHeight: new Cesium.CallbackProperty(e => {
                    if (extrudedHeight < maxHeight) extrudedHeight += num;
                    else {
                        extrudedHeight = maxHeight;
                    }
                    return extrudedHeight;
                }),
                material: this.options.color || Cesium.Color.RED,
            }
        });
    }

    addLabel() {
        let maxHeight = this.options.height || 200;
        let num = maxHeight / 60;
        let height = this.point[2] || 0;
        this.textEntity = this.viewer.entities.add({
            position: new Cesium.CallbackProperty(e => {
                if (height < maxHeight) height += num;
                else height = maxHeight;
                return Cesium.Cartesian3.fromDegrees(this.point[0], this.point[1], height);
            }, false),
            label: {
                text: this.options.label,
                fillColor: Cesium.Color.WHITE,
                scale: 0.5,
                font: 'normal 60px MicroSoft YaHei',
                distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0, 900000),
                scaleByDistance: new Cesium.NearFarScalar(50000, 1, 500000, 0.5),
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                style: Cesium.LabelStyle.FILL_AND_OUTLINE,
                pixelOffset: new Cesium.Cartesian2(0, -10),
                outlineWidth: 20,
                outlineColor: Cesium.Color.BLACK
            }
        })
    }

    remove() {
        this.viewer.entities.remove(this.textEntity);
        this.viewer.entities.remove(this.extrudedPolygonE);
    }
}