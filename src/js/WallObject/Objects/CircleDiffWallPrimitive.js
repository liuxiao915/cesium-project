 //圆形扩散墙
 export default class CircleDiffWallPrimitive {
     constructor(position, style) {
         this._position = position;
         this.primitive = undefined;
         this._height = style.wallHeight;
         this.radius = style.radius;
         this._slices = style.slices || 280;
         this._speed = style.speed || 20;
         this.currentHeight = style.wallHeight;
         this.currentRadius = style.minRadius || 0.1;
         this.minRadius = style.minRadius || 0.1;
         this.minHeight = style.minHeight || 1;
         this.color = style.wallColor || Cesium.Color.YELLOW;
         this.baseHeight = Cesium.Cartographic.fromCartesian(position).height;
     }

     //坐标串
     getPositions() {
         let modelMatrix = Cesium.Transforms.eastNorthUpToFixedFrame(this._position)
         let pnts = []
         for (let i = 0; i < this._slices; i++) {
             let angle = (i / this._slices) * Cesium.Math.TWO_PI;
             let x = Math.cos(angle);
             let y = Math.sin(angle);
             let point = new Cesium.Cartesian3(
                 x * this.currentRadius,
                 y * this.currentRadius,
                 0
             );
             pnts.push(
                 Cesium.Matrix4.multiplyByPoint(
                     modelMatrix,
                     point,
                     new Cesium.Cartesian3()
                 )
             );
         }
         pnts.push(pnts[0])
         return pnts
     }

     //高度集合
     getHeights(length, height) {
         let heights = []
         for (let i = 0; i < length; i++) {
             heights.push(height);
         }
         return heights;
     }

     //刷新 自动调用
     update(frameState) {
         this.primitive = this.primitive && this.primitive.destroy(); //注销资源
         this.currentRadius += this.radius / this._speed / 20;
         this.currentHeight -= this._height / this._speed / 20;

         if (
             this.currentRadius > this.radius ||
             this.currentHeight < this.minHeight
         ) {
             this.currentRadius = this.minRadius
             this.currentHeight = this._height
         }
         let positions = this.getPositions();
         if (!positions || !positions.length) {
             return false;
         }
         let geometry = new Cesium.WallGeometry({
             positions: positions,
             minimumHeights: this.getHeights(positions.length, this.baseHeight),
             maximumHeights: this.getHeights(positions.length, this.baseHeight + this.currentHeight)
         })

         this.primitive = new Cesium.Primitive({
             geometryInstances: new Cesium.GeometryInstance({
                 geometry
             }),
             appearance: new Cesium.MaterialAppearance({
                 material: new Cesium.Material({
                     fabric: {
                         type: 'CircleDiffWall',
                         uniforms: {
                             color: this.color
                         },
                         source: `
                            uniform vec4 color;
                            czm_material czm_getMaterial(czm_materialInput materialInput){
                              czm_material material = czm_getDefaultMaterial(materialInput);
                              vec2 st = materialInput.st;
                              material.diffuse = color.rgb * 2.5;
                              material.alpha = color.a * (1.0-fract(st.t)) * 0.8;
                              return material;
                            }
                        `
                     },
                     translucent: function(material) {
                         return true
                     }
                 }),
                 flat: true
             }),
             asynchronous: false
         })
         this.primitive.update(frameState);
     }
 }