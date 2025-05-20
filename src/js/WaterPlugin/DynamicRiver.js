export default class {
    constructor(viewer, positions, style) {
        this.viewer = viewer;
        this.positions = positions;
        this.style = style || {};

        this.image = Cesium.defaultValue(style.image, null); //贴图路径
        this.flipY = Cesium.defaultValue(style.flipY, false); //uv交换（图片横竖切换）
        this.width = Cesium.defaultValue(style.width, 10); //宽度
        this.height = Cesium.defaultValue(style.height, 0); //拔高数值
        this.alpha = Cesium.defaultValue(style.alpha, 0.5); //透明度
        this.speed = Cesium.defaultValue(style.speed, 1.0); //流动速度

        this.move = Cesium.defaultValue(style.move, true); //是否开启流动效果
        this.moveDir = Cesium.defaultValue(style.moveDir, true); //设置流动方向
        this.moveVar = Cesium.defaultValue(style.moveVar, new Cesium.Cartesian3(50, 1, 100)); //流动动画参数，不建议调整该参数
        this.resetPos();
    }

    createPrimitive() {
        //创建动态河流图元
        var sides = this.sideRes;
        var positions = new Float64Array(sides.vertexs);
        //定义河流对象的属性
        var attributes = new Cesium.GeometryAttributes();
        attributes.position = new Cesium.GeometryAttribute({
            componentDatatype: Cesium.ComponentDatatype.DOUBLE,
            componentsPerAttribute: 3,
            values: positions
        });
        attributes.st = new Cesium.GeometryAttribute({
            componentDatatype: Cesium.ComponentDatatype.FLOAT,
            componentsPerAttribute: 2,
            values: sides.uvs
        });
        //河流面对象创建，positions为河流面的关键点坐标序列，河面宽度等改变河流面大小
        var geometry = new Cesium.Geometry({
            attributes: attributes,
            indices: sides.indexs,
            primitiveType: Cesium.PrimitiveType.TRIANGLES,
            boundingSphere: Cesium.BoundingSphere.fromVertices(positions)
        });
        //根据河流面对象创建Geometry实例
        var instance = new Cesium.GeometryInstance({
            geometry: geometry
        });
        var renderState = new Cesium.RenderState();
        renderState.depthTest.enabled = true;
        //根据所有输入参数生成动态河流
        var primitive = new Cesium.Primitive({
            geometryInstances: instance, //要绘制的河流面对象
            appearance: new Cesium.Appearance({ //Appearance:外观定义了完整的GLSL顶点和片段着色器，以及用于绘制 Primitive 的呈现状态
                material: this.material, //用于确定片段颜色的材料
                renderState: renderState, //渲染几何体时要使用的WebGL固定功能状态。
                vertexShaderSource: "attribute vec3 position3DHigh;\nattribute vec3 position3DLow;\nattribute vec2 st;\nattribute float batchId;\n\nvarying vec3 v_positionMC;\nvarying vec3 v_positionEC;\nvarying vec2 v_st;\n\nvoid main()\n{\n    vec4 p = czm_computePosition();\n\n    v_positionMC = position3DHigh + position3DLow;           // position in model coordinates\n    v_positionEC = (czm_modelViewRelativeToEye * p).xyz;     // position in eye coordinates\n    v_st = st;\n\n    gl_Position = czm_modelViewProjectionRelativeToEye * p;\n}\n", //GLSL顶点着色器源
                fragmentShaderSource: "varying vec3 v_positionMC;\nvarying vec3 v_positionEC;\nvarying vec2 v_st;\n\nvoid main()\n{\n    czm_materialInput materialInput;\n\n    vec3 normalEC = normalize(czm_normal3D * czm_geodeticSurfaceNormal(v_positionMC, vec3(0.0), vec3(1.0)));\n    #ifdef FACE_FORWARD\n        normalEC = faceforward(normalEC, vec3(0.0, 0.0, 1.0), -normalEC);\n    #endif\n\n    materialInput.s = v_st.s;\n    materialInput.st = v_st;\n    materialInput.str = vec3(v_st, 0.0);\n\n    // Convert tangent space material normal to eye space\n    materialInput.normalEC = normalEC;\n    materialInput.tangentToEyeMatrix = czm_eastNorthUpToEyeCoordinates(v_positionMC, materialInput.normalEC);\n\n    // Convert view vector to world space\n    vec3 positionToEyeEC = -v_positionEC;\n    materialInput.positionToEyeEC = positionToEyeEC;\n\n    czm_material material = czm_getMaterial(materialInput);\n\n    #ifdef FLAT\n        gl_FragColor = vec4(material.diffuse + material.emission, material.alpha);\n    #else\n        gl_FragColor = czm_phong(normalize(positionToEyeEC), material, czm_lightDirectionEC);\n    #endif\n}\n"
            })
        });

        return primitive;
    }

    prepareMaterial() {
        if (this.image) {
            var material = new Cesium.Material({
                fabric: {
                    uniforms: {
                        image: this.image, //贴图路径
                        alpha: this.alpha, //透明度
                        moveVar: this.moveVar, //流动动画参数，不建议调整该参数
                        reflux: this.moveDir ? -1 : 1,
                        speed: this.speed, //流动速度
                        move: this.move, //是否开启流动效果
                        flipY: this.flipY //uv交换（图片横竖切换）
                    },
                    source: "czm_material czm_getMaterial(czm_materialInput materialInput) { \n    czm_material material = czm_getDefaultMaterial(materialInput); \n    vec2 st = materialInput.st;\n    if(move){\n        float r = sqrt((st.x-0.8)*(st.x-0.8) + (st.y-0.8)*(st.y-0.8));\n        float r2 = sqrt((st.x-0.2)*(st.x-0.2) + (st.y-0.2)*(st.y-0.2));\n        float z = cos(moveVar.x*r + czm_frameNumber/100.0*moveVar.y)/moveVar.z;\n        float z2 = cos(moveVar.x*r2 + czm_frameNumber/100.0*moveVar.y)/moveVar.z;\n        st += sqrt(z*z+z2*z2);\n        st.s += reflux * czm_frameNumber/1000.0 * speed;\n        st.s = mod(st.s,1.0);\n    }\n    if(flipY){\n        st = vec2(st.t,st.s);\n    }\n    vec4 colorImage = texture2D(image, st);\n    material.alpha = alpha;\n    material.diffuse = colorImage.rgb; \n    return material; \n}"

                }
            });
            return material;
        } else {
            var material = Cesium.Material.fromType('Color');
            material.uniforms.color = new Cesium.Color(0.0, 1.0, 0.0, this.alpha);
            return material;
        }
    }

    resetPos() {
        if (this.riverPrimitive) {
            this.viewer.scene.primitives.remove(this.riverPrimitive);
            delete this.riverPrimitive;
        }

        this.sideRes = this.Lines2Plane(this.positions, this.width, this.height);
        if (!this.sideRes) return;

        this.material = this.prepareMaterial();
        this.riverPrimitive = this.createPrimitive();
        this.viewer.scene.primitives.add(this.riverPrimitive);
    }

    Lines2Plane(lineArr, width, height) {
        if (!lineArr || lineArr.length <= 1 || !width || width == 0) {
            console.log("请确认参数符合规则：数组长度大于1，宽高不能为0！", lineArr);
            return;
        }
        var len = lineArr.length;
        var leftPots = [];
        var rightPots = [];
        var halfW = width / 2.0;
        for (var i = 0; i < len; i++) {
            var prevP = void 0;
            var currP = void 0;
            var nextP = void 0;
            var leftPot = void 0;
            var rightPot = void 0;
            if (i == 0) {
                prevP = lineArr[i];
                currP = lineArr[i];
                nextP = lineArr[i + 1];
            } else if (i == len - 1) {
                prevP = lineArr[i - 1];
                currP = lineArr[i];
                nextP = lineArr[i - 1];
            } else {
                prevP = lineArr[i - 1];
                currP = lineArr[i];
                nextP = lineArr[i + 1];
            }

            if (height != 0) {
                prevP = this.RaisePoint(prevP, height);
                currP = this.RaisePoint(currP, height);
                nextP = this.RaisePoint(nextP, height);
            }

            if (prevP && currP && nextP) {
                var sides = this.GetSides(currP, nextP, halfW);
                leftPot = sides.left;
                rightPot = sides.right;

                if (i == 0) {
                    leftPots.push(leftPot);
                    rightPots.push(rightPot);
                    leftPots.push(leftPot);
                    rightPots.push(rightPot);
                    continue;
                } else {
                    if (i < len - 1) {
                        leftPots.push(leftPot);
                        rightPots.push(rightPot);
                    } else {
                        leftPots.push(rightPot);
                        rightPots.push(leftPot);
                        leftPots.push(rightPot);
                        rightPots.push(leftPot);
                        continue;
                    }
                }

                sides = this.GetSides(currP, prevP, halfW);
                leftPot = sides.left;
                rightPot = sides.right;
                leftPots.push(rightPot);
                rightPots.push(leftPot);
            }
        }

        var leftPotsRes = [];
        var rightPotsRes = [];
        if (leftPots.length == len * 2) {
            for (var _i = 0; _i < len; _i++) {
                var CurrP = lineArr[_i];

                var lf1 = leftPots[_i * 2 + 0];
                var lf2 = leftPots[_i * 2 + 1];
                var dir1 = Cesium.Cartesian3.subtract(lf1, CurrP, new Cesium.Cartesian3());
                var dir2 = Cesium.Cartesian3.subtract(lf2, CurrP, new Cesium.Cartesian3());
                var avgDir = Cesium.Cartesian3.add(dir1, dir2, new Cesium.Cartesian3());
                var avgPot = Cesium.Cartesian3.add(CurrP, avgDir, new Cesium.Cartesian3());
                leftPotsRes.push(Cesium.clone(avgPot));

                var rg1 = rightPots[_i * 2 + 0];
                var rg2 = rightPots[_i * 2 + 1];
                dir1 = Cesium.Cartesian3.subtract(rg1, CurrP, new Cesium.Cartesian3());
                dir2 = Cesium.Cartesian3.subtract(rg2, CurrP, new Cesium.Cartesian3());
                avgDir = Cesium.Cartesian3.add(dir1, dir2, new Cesium.Cartesian3());
                avgPot = Cesium.Cartesian3.add(CurrP, avgDir, new Cesium.Cartesian3());
                rightPotsRes.push(Cesium.clone(avgPot));
            }
        } else {
            console.log("计算左右侧点出问题！");
            return;
        }

        var uvs = [];
        var vertexs = [];
        var vertexsH = [];
        var vertexsL = [];
        var indexs = [];

        //先记录右边点，后记录左边点、记录2遍为了分离UV
        for (var _i2 = 0; _i2 < len; _i2++) {
            var encodeRes = Cesium.EncodedCartesian3.fromCartesian(rightPotsRes[_i2]);
            vertexs.push(rightPotsRes[_i2].x);
            vertexs.push(rightPotsRes[_i2].y);
            vertexs.push(rightPotsRes[_i2].z);

            vertexsH.push(encodeRes.high.x);
            vertexsH.push(encodeRes.high.y);
            vertexsH.push(encodeRes.high.z);

            vertexsL.push(encodeRes.low.x);
            vertexsL.push(encodeRes.low.y);
            vertexsL.push(encodeRes.low.z);

            uvs.push(1, 1);

            //记录索引以及UV
            if (_i2 < len - 1) {
                indexs.push(_i2 + len * 2);
                indexs.push(_i2 + 1);
                indexs.push(_i2 + 1 + len);

                indexs.push(_i2 + len * 2);
                indexs.push(_i2 + 1 + len);
                indexs.push(len + _i2 + len * 2);
            }
        }
        for (var _i3 = 0; _i3 < len; _i3++) {
            var _encodeRes = Cesium.EncodedCartesian3.fromCartesian(leftPotsRes[_i3]);
            vertexs.push(leftPotsRes[_i3].x);
            vertexs.push(leftPotsRes[_i3].y);
            vertexs.push(leftPotsRes[_i3].z);

            vertexsH.push(_encodeRes.high.x);
            vertexsH.push(_encodeRes.high.y);
            vertexsH.push(_encodeRes.high.z);

            vertexsL.push(_encodeRes.low.x);
            vertexsL.push(_encodeRes.low.y);
            vertexsL.push(_encodeRes.low.z);

            uvs.push(1, 0);
        }

        for (var _i4 = 0; _i4 < len; _i4++) {
            var _encodeRes2 = Cesium.EncodedCartesian3.fromCartesian(rightPotsRes[_i4]);
            vertexs.push(rightPotsRes[_i4].x);
            vertexs.push(rightPotsRes[_i4].y);
            vertexs.push(rightPotsRes[_i4].z);

            vertexsH.push(_encodeRes2.high.x);
            vertexsH.push(_encodeRes2.high.y);
            vertexsH.push(_encodeRes2.high.z);

            vertexsL.push(_encodeRes2.low.x);
            vertexsL.push(_encodeRes2.low.y);
            vertexsL.push(_encodeRes2.low.z);

            uvs.push(0, 1);
        }
        for (var _i5 = 0; _i5 < len; _i5++) {
            var _encodeRes3 = Cesium.EncodedCartesian3.fromCartesian(leftPotsRes[_i5]);
            vertexs.push(leftPotsRes[_i5].x);
            vertexs.push(leftPotsRes[_i5].y);
            vertexs.push(leftPotsRes[_i5].z);

            vertexsH.push(_encodeRes3.high.x);
            vertexsH.push(_encodeRes3.high.y);
            vertexsH.push(_encodeRes3.high.z);

            vertexsL.push(_encodeRes3.low.x);
            vertexsL.push(_encodeRes3.low.y);
            vertexsL.push(_encodeRes3.low.z);

            uvs.push(0, 0);
        }

        return {
            left: leftPotsRes,
            right: rightPotsRes,
            self: lineArr,
            vertexs: new Float32Array(vertexs),
            vertexsH: new Float32Array(vertexsH),
            vertexsL: new Float32Array(vertexsL),
            indexs: new Uint16Array(indexs),
            uvs: new Float32Array(uvs)
        };
    }

    RaisePoint(pot, height) {
        if (!(pot instanceof Cesium.Cartesian3)) {
            console.log("请确认点是Cartesian3类型！");
            return;
        }
        if (!height || height == 0) {
            console.log("请确认高度是非零数值！");
            return;
        }
        var dir = Cesium.Cartesian3.normalize(pot, new Cesium.Cartesian3());
        var ray = new Cesium.Ray(pot, dir);
        return Cesium.Ray.getPoint(ray, height);
    }

    GetSides(firstP, sceondP, halfW) {
        var dir = Cesium.Cartesian3.normalize(Cesium.Cartesian3.subtract(sceondP, firstP, new Cesium.Cartesian3()), new Cesium.Cartesian3());
        var nor = Cesium.Cartesian3.normalize(firstP, new Cesium.Cartesian3());
        var leftDir = Cesium.Cartesian3.cross(nor, dir, new Cesium.Cartesian3());
        var rightDir = Cesium.Cartesian3.cross(dir, nor, new Cesium.Cartesian3());
        var leftray = new Cesium.Ray(firstP, leftDir);
        var rightray = new Cesium.Ray(firstP, rightDir);
        var leftPot = Cesium.Ray.getPoint(leftray, halfW);
        var rightPot = Cesium.Ray.getPoint(rightray, halfW);
        return {
            left: leftPot,
            right: rightPot
        };
    }

    remove() {
        this.viewer.scene.primitives.remove(this.riverPrimitive);
    }
}