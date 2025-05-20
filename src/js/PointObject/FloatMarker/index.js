//浮动点类
export default class FloatMarker {
    constructor(viewer, position, style) {
        this.viewer = viewer;
        //坐标
        let c = Cesium.Cartographic.fromCartesian(position);
        this.lng = Cesium.Math.toDegrees(c.longitude);
        this.lat = Cesium.Math.toDegrees(c.latitude);
        this.height = c.height;

        this.style = style || {
            image: "static/images/poi/float.png", //图标
            lineHeight: 16, //线高
            bounceHeight: 1, //高度
            increment: 0.008, //增量
        };
        this.add();
    }

    //添加图标点
    add() {
        let mMinH = this.height + this.style.lineHeight; //marker的最小高度
        let mH = mMinH; //当前高度
        let i = true; //增减
        let mMaxH = mMinH + this.style.bounceHeight; //最大高度 

        this.floatMarker = this.viewer.entities.add({
            position: new Cesium.CallbackProperty(e => {
                if (i) {
                    mH += this.style.increment;
                    if (mH > mMaxH) i = false;
                } else {
                    mH -= this.style.increment;
                    if (mH < mMinH) i = true;
                }
                return Cesium.Cartesian3.fromDegrees(this.lng, this.lat, mH);
            }),
            billboard: {
                image: this.style.image,
                height: 78,
                width: 42,
                distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0, 2000),
            },
        });

        //线
        this.line = this.viewer.entities.add({
            polyline: {
                positions: Cesium.Cartesian3.fromDegreesArrayHeights([
                    this.lng, this.lat, this.height,
                    this.lng, this.lat, mMinH
                ]),
                //  material: Cesium.Color.AQUA.withAlpha(0.8),
                material: new Cesium.PolylineDashMaterialProperty({ color: Cesium.Color.AQUA }),
                width: 2,
                distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0, 2000),
            },
        });
    }

    remove() {
        this.viewer.entities.remove(this.floatMarker);
        this.viewer.entities.remove(this.line);
    }
}