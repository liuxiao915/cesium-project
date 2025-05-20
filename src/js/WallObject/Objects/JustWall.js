//正多边形墙体  圆形围墙也可以使用规则围墙实现
import MaterialFactory from "../MaterialFactory";
import MaterialTypes from "../MaterialTypes"
import { generateCirclePoints } from "../../XT3dUtils"

export default class {
    constructor(viewer, position, style) {
        this.viewer = viewer;
        this.radius = style.radius || 100;
        this.wallHeight = style.wallHeight || 200;
        style.materialType = style.materialType || 1;
        this.edgeCount = style.edgeCount || 5; //边数量
        if (style.edgeCount < 3) {
            this.edgeCount = 3;
        }
        if (style.edgeCount > 12) {
            this.edgeCount = 12;
        }
        this.generatePositions(position);

        //流动墙体单独处理
        if (style.materialType == MaterialTypes.LINEFLOW) {
            this.flowWallMaterial = MaterialFactory.createMaterial(style.materialType, {
                color: style.wallColor || Cesium.Color.RED,
                duration: style.duration || 1000,
            });
            this.addFlowWall();
            //围墙材质
            this.wallMaterial = MaterialFactory.createMaterial(MaterialTypes.BASEGRADIENT, {
                color: style.wallColor || Cesium.Color.RED,
            });
            this.addWall();
            return;
        }

        //围墙材质
        this.wallMaterial = MaterialFactory.createMaterial(style.materialType, {
            color: style.wallColor || Cesium.Color.RED, //渐变 流动 走马灯可用
            duration: style.duration || 1000,
            count: style.count || 2, //走马灯可用
            colorStops: style.colorStops, //线性渐变时可用
        });
        this.addWall();
    }

    //构造点串
    generatePositions(position) {
        //转为经纬度
        let c = Cesium.Cartographic.fromCartesian(position);
        if (c.height < 0) c.height = 0;
        this.baseHeight = c.height;
        let degrees = [Cesium.Math.toDegrees(c.longitude), Cesium.Math.toDegrees(c.latitude), c.height];
        let points = generateCirclePoints([degrees[0], degrees[1]], this.radius, this.edgeCount);
        let positions = this.pointsToPositions(points, degrees[2]);
        this.setPositions(positions);
    }

    //二维点转三维点
    pointsToPositions(points, height) {
        let positions = [];
        points.map(item => {
            positions.push(Cesium.Cartesian3.fromDegrees(item[0], item[1], height))
        })
        return positions;
    }

    //设置点串
    setPositions(value) {
        this.positions = value ? value : [];
        this.initHeights();
    }

    //初始化高度
    initHeights() {
        this.minimumHeights = new Array(this.positions.length).fill(this.baseHeight);
        this.maximumHeights = new Array(this.positions.length).fill(this.baseHeight + this.wallHeight);
    }

    //添加墙体
    addWall() {
        this.wallEntity = this.viewer.entities.add({
            wall: {
                positions: this.positions,
                minimumHeights: this.minimumHeights,
                maximumHeights: this.maximumHeights,
                material: this.wallMaterial
            }
        });
    }

    //添加动态墙体
    addFlowWall() {
        this.flowWallEntity = this.viewer.entities.add({
            wall: {
                positions: this.positions,
                minimumHeights: this.minimumHeights,
                maximumHeights: this.maximumHeights,
                material: this.flowWallMaterial
            }
        });
    }

    //移除墙体对象
    remove() {
        this.viewer.entities.remove(this.wallEntity);
        this.viewer.entities.remove(this.flowWallEntity);
    }
}