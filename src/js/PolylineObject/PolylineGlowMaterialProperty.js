export default class {
    constructor(glowPower, color) {
        return new Cesium.PolylineGlowMaterialProperty({ //设置Glow材质
            glowPower: glowPower,
            color: color
        });
    }
}