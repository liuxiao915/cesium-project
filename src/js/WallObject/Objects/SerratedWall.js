//锯齿状围栏
export default class {
    constructor(viewer, positions, style) {
        this.viewer = viewer;
        style = style || {};

        this.wallHeight = style.wallHeight || 200;
        style.direction = style.direction || 1; // 1 or 0
        style.speed = style.speed || 600;

        this.height = Cesium.defaultValue(style.wallHeight, 500);

        this.color = Cesium.defaultValue(style.color, Cesium.Color.YELLOW);
        this.speed = Cesium.defaultValue(style.speed, 600);
        this.direction = Cesium.defaultValue(style.direction, -1); //方向：1往上、-1往下 

        this.addPrimitive(positions);
    }

    //创建geometry
    createGeometry(positions) {
        let cps = positions;
        let up = this.addPositionsHeight(cps, this.height);

        //计算位置
        let pos = []; //坐标
        let sts = []; //纹理
        let indices = []; //索引
        let normal = []; //法向量

        for (let i = 0, len = cps.length; i < len; i++) {
            let ni = i + 1;
            if (ni == len) ni = 0;

            pos.push.apply(pos, [cps[i].x, cps[i].y, cps[i].z]);
            pos.push.apply(pos, [cps[ni].x, cps[ni].y, cps[ni].z]);
            pos.push.apply(pos, [up[ni].x, up[ni].y, up[ni].z]);
            pos.push.apply(pos, [up[i].x, up[i].y, up[i].z]);

            normal.push.apply(normal, [0, 0, 1]);
            normal.push.apply(normal, [0, 0, 1]);
            normal.push.apply(normal, [0, 0, 1]);
            normal.push.apply(normal, [0, 0, 1]);

            sts.push.apply(sts, [0, 0, 1, 0, 1, 1, 0, 1]); //四个点的纹理一次存入

            let ii = i * 4;
            let i1 = ii + 1;
            let i2 = ii + 2;
            let i3 = ii + 3;
            indices.push.apply(indices, [ii, i1, i2, i2, i3, ii]);
        }

        positions = new Float64Array(pos);
        let gi = new Cesium.GeometryInstance({
            geometry: new Cesium.Geometry({
                attributes: {
                    position: new Cesium.GeometryAttribute({
                        // 使用double类型的position进行计算
                        componentDatatype: Cesium.ComponentDatatype.DOUBLE,
                        componentsPerAttribute: 3,
                        values: positions
                    }),
                    normal: new Cesium.GeometryAttribute({
                        componentDatatype: Cesium.ComponentDatatype.FLOAT,
                        componentsPerAttribute: 3,
                        values: new Float32Array(normal)
                    }),
                    st: new Cesium.GeometryAttribute({
                        componentDatatype: Cesium.ComponentDatatype.FLOAT,
                        componentsPerAttribute: 2,
                        values: new Float32Array(sts)
                    })
                },
                indices: new Uint16Array(indices),
                primitiveType: Cesium.PrimitiveType.TRIANGLES,
                boundingSphere: Cesium.BoundingSphere.fromVertices(positions)
            })
        });

        return gi;
    }

    //添加墙体
    addPrimitive(positions) {
        let geo = this.createGeometry(positions);
        this.primitive = new Cesium.Primitive({
            geometryInstances: geo,
            appearance: new Cesium.MaterialAppearance({
                material: new Cesium.Material({
                    translucent: true,
                    fabric: {
                        uniforms: {
                            u_color: this.color,
                            speed: this.speed,
                            direction: this.direction
                        },
                        source: `uniform float direction;uniform float speed;uniform vec4 u_color;czm_material czm_getMaterial( czm_materialInput cmi )
                        {
                            czm_material material = czm_getDefaultMaterial(cmi);
                            vec2 st = cmi.st;
                            float t = fract(speed*czm_frameNumber/1000.0) * direction;
                            vec2 st1 = vec2(fract(st.s - t),st.t);
                            vec4 color = vec4(0.,0.,0.,0.);
                            float alpha = 1.-st.t;
                            float value = fract(st1.s/0.25);
                            alpha *= sin(value * 3.1415926);
                            color = vec4(u_color.rgb * u_color.a, alpha * 1.2);
                            material.diffuse = color.rgb;
                            material.alpha = color.a;
                            return material;
                        }`

                    }
                }),
                vertexShaderSource: `
                attribute vec3 position3DHigh;
                attribute vec3 position3DLow;
                attribute vec3 normal;
                attribute vec2 st;
                attribute float batchId;
                varying vec2 v_st;
                varying vec3 v_normalEC;
                varying vec3 v_positionEC;
                void main()
                {
                    vec4 p = czm_translateRelativeToEye(position3DHigh,position3DLow);
                    v_positionEC = (czm_modelViewRelativeToEye * p).xyz;
                    v_normalEC = czm_normal * normal;
                    v_st=st;
                    gl_Position = czm_modelViewProjectionRelativeToEye * p;
                }`,
                fragmentShaderSource: `
                varying vec3 v_positionEC;
                varying vec3 v_normalEC;
                varying vec2 v_st;
                void main()
                {
                    vec3 positionToEyeEC = -v_positionEC;
                    vec3 normalEC = normalize(v_normalEC);
                    #ifdef FACE_FORWARD
                        normalEC = faceforward(normalEC, vec3(0.0, 0.0, 1.0), -normalEC);
                    #endif
                    czm_materialInput materialInput;
                    materialInput.normalEC = normalEC;
                    materialInput.positionToEyeEC = positionToEyeEC;
                    materialInput.st = v_st;
                    czm_material material = czm_getMaterial(materialInput);
                    gl_FragColor = vec4(material.diffuse + material.emission, material.alpha);
                }`
            }),
            asynchronous: false
        });

        this.viewer.scene.primitives.add(this.primitive);
    }

    addPositionsHeight(positions, addHeight) {
        addHeight = Number(addHeight) || 0;

        if (isNaN(addHeight) || addHeight == 0) return positions;

        if (positions instanceof Array) {
            let arr = [];
            for (let i = 0, len = positions.length; i < len; i++) {
                let car = Cesium.Cartographic.fromCartesian(positions[i]);
                let point = Cesium.Cartesian3.fromRadians(car.longitude, car.latitude, car.height + addHeight);
                arr.push(point);
            }
            return arr;
        } else {
            let car = Cesium.Cartographic.fromCartesian(positions);
            return Cesium.Cartesian3.fromRadians(car.longitude, car.latitude, car.height + addHeight);
        }
    }

    //移除墙体对象
    remove() {
        this.viewer.entities.remove(this.wallEntity);
        this.viewer.entities.remove(this.flowWallEntity);
    }
}