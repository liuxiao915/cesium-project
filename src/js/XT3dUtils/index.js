 //获取一个圆的边缘坐标
 export function generateCirclePoints(center, radius, steps) {
     let points = [];
     steps = steps || 360;
     let num = parseInt(360 / steps);
     for (let i = 0; i <= 360; i += num) {
         points.push(getCirclePoint(center[0], center[1], i, radius))
     }
     return points;
 }

 export function getCirclePoint(lon, lat, angle, radius) {
     let dx = radius * Math.sin(angle * Math.PI / 180.0);
     let dy = radius * Math.cos(angle * Math.PI / 180.0);
     let ec = 6356725 + (6378137 - 6356725) * (90.0 - lat) / 90.0;
     let ed = ec * Math.cos(lat * Math.PI / 180);
     let newLon = (dx / ed + lon * Math.PI / 180.0) * 180.0 / Math.PI;
     let newLat = (dy / ec + lat * Math.PI / 180.0) * 180.0 / Math.PI;
     return [newLon, newLat];
 }

 //场景图片
 export function getSceneImage(scene, height, width) {
     let canvas = scene.canvas;
     let image = new Image();
     image.src = canvas.toDataURL("image/png");

     return new Promise((resolve, reject) => {
         image.onload = function() {
             canvas = document.createElement("canvas");
             canvas.width = width;
             canvas.height = height;
             canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
             resolve(canvas.toDataURL("image/jpeg"));
         }
     });

 }

 export function pickCamera(scene) {
     let p = {
         heading: scene.camera.heading,
         pitch: scene.camera.pitch,
         roll: scene.camera.roll,
         x: scene.camera.position.x,
         y: scene.camera.position.y,
         z: scene.camera.position.z,
     }
     return p;
 }


 // 笛卡尔转经纬度点
 export function cartesian3ToCoordinates(position) {
     const c = Cesium.Cartographic.fromCartesian(position);
     return [
         Cesium.Math.toDegrees(c.longitude),
         Cesium.Math.toDegrees(c.latitude),
         c.height
     ];
 }

 export function cartesian3ToLonLat(position) {
     const c = Cesium.Cartographic.fromCartesian(position);
     return [
         Cesium.Math.toDegrees(c.longitude),
         Cesium.Math.toDegrees(c.latitude)
     ];
 }


 //=================贝塞尔曲线开始===============

 // 贝塞尔曲线二维转三维  返回一个三维点数组
 // 参数： x1,y1,x2,y2,h 两点经纬度坐标和飞线高度
 export function parabola(startPoint, endPoint, height, count) {
     let points = getBSRPoints(startPoint[0], startPoint[1], endPoint[0], endPoint[1], height, count);
     let degreesArrayHeights = []
     for (let i in points) {
         degreesArrayHeights.push(points[i][0])
         degreesArrayHeights.push(points[i][1])
         degreesArrayHeights.push(points[i][2])
     }
     return Cesium.Cartesian3.fromDegreesArrayHeights(degreesArrayHeights);
 }

 function getBSRPoints(x1, y1, x2, y2, h, count) {
     let point1 = [y1, 0]
     let point2 = [(y2 + y1) / 2, h]
     let point3 = [y2, 0]
     let arr = getBSR(point1, point2, point3, count)
     let arr3d = []
     for (let i in arr) {
         let x = (x2 - x1) * (arr[i][0] - y1) / (y2 - y1) + x1
         arr3d.push([x, arr[i][0], arr[i][1]])
     }
     return arr3d
 }


 // 生成贝塞尔曲线
 function getBSR(point1, point2, point3, count) {
     var ps = [{ x: point1[0], y: point1[1] }, { x: point2[0], y: point2[1] }, { x: point3[0], y: point3[1] }]
     let guijipoints = CreateBezierPoints(ps, count || 100);
     return guijipoints
 }


 // 贝赛尔曲线算法
 // 参数：
 // anchorpoints: [{ x: 116.30, y: 39.60 }, { x: 37.50, y: 40.25 }, { x: 39.51, y: 36.25 }]
 function CreateBezierPoints(anchorpoints, pointsAmount) {
     var points = [];
     for (var i = 0; i < pointsAmount; i++) {
         var point = MultiPointBezier(anchorpoints, i / pointsAmount)
         points.push([point.x, point.y]);
     }
     return points;
 }

 function MultiPointBezier(points, t) {
     var len = points.length;
     var x = 0,
         y = 0;
     var erxiangshi = function(start, end) {
         var cs = 1,
             bcs = 1;
         while (end > 0) {
             cs *= start;
             bcs *= end;
             start--;
             end--;
         }
         return (cs / bcs);
     };
     for (var i = 0; i < len; i++) {
         var point = points[i];
         x += point.x * Math.pow((1 - t), (len - 1 - i)) * Math.pow(t, i) * (erxiangshi(len - 1, i));
         y += point.y * Math.pow((1 - t), (len - 1 - i)) * Math.pow(t, i) * (erxiangshi(len - 1, i));
     }
     return { x: x, y: y };
 }
 //=================贝塞尔曲线结束===============


 /*
// startColor：开始颜色hex
// endColor：结束颜色hex
// step:几个阶级（几步）
*/
 export function gradientColor(startColor, endColor, step) {
     let startRGB = colorToRgb(startColor); //转换为rgb数组模式
     let startR = startRGB[0];
     let startG = startRGB[1];
     let startB = startRGB[2];

     let endRGB = colorToRgb(endColor);
     let endR = endRGB[0];
     let endG = endRGB[1];
     let endB = endRGB[2];

     let sR = (endR - startR) / step; //总差值
     let sG = (endG - startG) / step;
     let sB = (endB - startB) / step;

     var colorArr = [];
     for (var i = 0; i < step; i++) {
         //计算每一步的hex值
         var hex = colorToHex('rgb(' + parseInt((sR * i + startR)) + ',' + parseInt((sG * i + startG)) + ',' + parseInt((sB * i + startB)) + ')');
         colorArr.push(hex);
     }
     return colorArr;
 }

 // 将hex表示方式转换为rgb表示方式(这里返回rgb数组模式)
 function colorToRgb(sColor) {
     var reg = /^#([0-9a-fA-f]{3}|[0-9a-fA-f]{6})$/;
     var sColor = sColor.toLowerCase();
     if (sColor && reg.test(sColor)) {
         if (sColor.length === 4) {
             var sColorNew = "#";
             for (var i = 1; i < 4; i += 1) {
                 sColorNew += sColor.slice(i, i + 1).concat(sColor.slice(i, i + 1));
             }
             sColor = sColorNew;
         }
         //处理六位的颜色值
         var sColorChange = [];
         for (var i = 1; i < 7; i += 2) {
             sColorChange.push(parseInt("0x" + sColor.slice(i, i + 2)));
         }
         return sColorChange;
     } else {
         return sColor;
     }
 };

 // 将rgb表示方式转换为hex表示方式
 function colorToHex(rgb) {
     var _this = rgb;
     var reg = /^#([0-9a-fA-f]{3}|[0-9a-fA-f]{6})$/;
     if (/^(rgb|RGB)/.test(_this)) {
         var aColor = _this.replace(/(?:\(|\)|rgb|RGB)*/g, "").split(",");
         var strHex = "#";
         for (var i = 0; i < aColor.length; i++) {
             var hex = Number(aColor[i]).toString(16);
             hex = hex < 10 ? 0 + '' + hex : hex; // 保证每个rgb的值为2位
             if (hex === "0") {
                 hex += hex;
             }
             strHex += hex;
         }
         if (strHex.length !== 7) {
             strHex = _this;
         }

         return strHex;
     } else if (reg.test(_this)) {
         var aNum = _this.replace(/#/, "").split("");
         if (aNum.length === 6) {
             return _this;
         } else if (aNum.length === 3) {
             var numHex = "#";
             for (var i = 0; i < aNum.length; i += 1) {
                 numHex += (aNum[i] + aNum[i]);
             }
             return numHex;
         }
     } else {
         return _this;
     }
 }