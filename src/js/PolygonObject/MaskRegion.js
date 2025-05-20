// 仅适用于东半球

export default class {
    constructor(viewer, positions, options) {
        this.viewer = viewer;
        this.positions = positions;
        this.options = options || {
            fillColor: Cesium.Color.BLUE.withAlpha(0.5),
            lineWidth: 2,
            lineColor: Cesium.Color.AQUA.withAlpha(0.7)
        }

        this.createW_MaskRegion();
        this.createE_MaskRegion(positions);
    }

    //西半球遮罩面
    createW_MaskRegion() {
        let wDs = [-0.00001, 60, -0.00001, -60, -180, -60, -180, 60, -0.00001, 60];
        this.wEntity = this.viewer.entities.add({
            polygon: {
                hierarchy: {
                    positions: Cesium.Cartesian3.fromDegreesArray(wDs),
                },
                material: this.options.fillColor
            }
        });
    }

    //东半球遮罩面
    createE_MaskRegion(positions) {
        let eDs = [0.00001, 60, 0.00001, -60, 180, -60, 180, 60, 0.00001, 60];
        this.eEntity = this.viewer.entities.add({
            polygon: {
                hierarchy: {
                    positions: Cesium.Cartesian3.fromDegreesArray(eDs),
                    holes: [{
                        positions: positions
                    }]
                },
                material: this.options.fillColor
            },
            polyline: {
                positions: positions,
                width: this.options.lineWidth,
                material: this.options.lineColor,
            }
        });
    }

    //移除
    remove() {
        this.viewer.entities.remove(this.eEntity);
        this.viewer.entities.remove(this.wEntity);
    }
}