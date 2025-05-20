 import PlotTypes from "../../PlotTypes"

 import Polygon from "../Polygon"
 import { generateCirclePoints } from "../../../../XT3dUtils"

 export default class Circle extends Polygon {

     constructor(viewer, geoFeature) {
         super(viewer, geoFeature);

         this.properties.plotType = PlotTypes.CIRCLE; //标绘类型
         this.properties.plotName = "正圆"; //标绘名称 
         this.fixPointCount = 2;
     }

     generate() {
         var count = this.getPointCount();
         if (count < 2) {
             return;
         }
         var center = this.coordinates[0][0];
         var radius = this.distance(center, this.coordinates[0][1]);
         this.generatePositions(generateCirclePoints(center, radius));
     }

     //计算两个点的距离
     distance(lngLat1, lngLat2) {
         var radLat1 = lngLat1[1] * Math.PI / 180.0;
         var radLat2 = lngLat2[1] * Math.PI / 180.0;
         var a = radLat1 - radLat2;
         var b = lngLat1[0] * Math.PI / 180.0 - lngLat2[0] * Math.PI / 180.0;
         var s = 2 * Math.asin(Math.sqrt(Math.pow(Math.sin(a / 2), 2) + Math.cos(radLat1) * Math.cos(radLat2) * Math.pow(Math.sin(b / 2), 2)));
         s = s * 6378.137;
         s = Math.round(s * 10000) / 10;
         return s
     }
 }