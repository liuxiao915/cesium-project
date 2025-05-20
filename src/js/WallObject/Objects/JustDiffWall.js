//圆形扩散墙
import MaterialFactory from "../MaterialFactory"
import MaterialTypes from "../MaterialTypes"
import { generateCirclePoints } from "../../XT3dUtils"

export default class {
    constructor(viewer, position, style) {
        this.viewer = viewer;
        style = style || {};

        this.wallHeight = style.wallHeight || 200;
        this.radius = style.radius || 100;
        this.wallMaterial = MaterialFactory.createMaterial(MaterialTypes.BASEGRADIENT, {
            color: style.wallColor || Cesium.Color.RED,
        });

        this.edgeCount = style.edgeCount || 5; //边数量
        if (style.edgeCount < 3) {
            this.edgeCount = 3;
        }
        if (style.edgeCount > 12) {
            this.edgeCount = 12;
        }

        this.init(position);
        this.createEntity();
    }

    //初始化
    init(position) {
        //转为经纬度
        let c = Cesium.Cartographic.fromCartesian(position);
        if (c.height < 0) c.height = 0;
        this.baseHeight = c.height;

        this.centerDegrees = [Cesium.Math.toDegrees(c.longitude), Cesium.Math.toDegrees(c.latitude), c.height];
        this.currentRadius = this.radius;
        this.rPositions = {}; //坐标缓存
        let points = generateCirclePoints([this.centerDegrees[0], this.centerDegrees[1]], this.radius, this.edgeCount);
        let positions = this.pointsToPositions(points, this.centerDegrees[2]);
        this.rPositions[this.radius] = positions;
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

    //获取坐标串
    getPositions() {
        this.currentRadius += 5;
        if (this.currentRadius >= this.radius) this.currentRadius = 1;
        this.dMaximumHeights = this.maximumHeights.map(num => {
            return num * ((this.radius - this.currentRadius) / this.radius) + 0.01
        })
        if (this.rPositions[this.currentRadius]) return this.rPositions[this.currentRadius];
        let points = generateCirclePoints([this.centerDegrees[0], this.centerDegrees[1]], this.currentRadius, this.edgeCount);
        let positions = this.pointsToPositions(points, this.centerDegrees[2]);
        this.rPositions[this.currentRadius] = positions;
        return this.rPositions[this.currentRadius];
    }

    //初始化高度
    initHeights() {
        this.minimumHeights = new Array(this.positions.length).fill(this.baseHeight);
        this.maximumHeights = new Array(this.positions.length).fill(this.baseHeight + this.wallHeight);
        this.dMaximumHeights = [...this.maximumHeights];
    }

    //创建实体
    createEntity() {
        this.addWall();
    }

    //添加墙体
    addWall() {
        this.wallEntity = this.viewer.entities.add({
            wall: {
                positions: new Cesium.CallbackProperty(e => {
                    return this.getPositions()
                }, false),
                minimumHeights: this.minimumHeights,
                maximumHeights: new Cesium.CallbackProperty(e => {
                    return this.dMaximumHeights;
                }, false),
                material: this.wallMaterial
            }
        });
    }

    //移除墙体对象
    remove() {
        this.viewer.entities.remove(this.wallEntity);
    }
}