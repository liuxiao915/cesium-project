var _ViewShed3D2 = "uniform float uVerticalAnage;\r\nuniform float dis;\r\nuniform float uHorizontalAngle;\r\nuniform vec3 visibleColor;\r\nuniform vec3 disVisibleColor;\r\nuniform float mixNum;\r\nuniform sampler2D colorTexture;\r\nuniform sampler2D wishShadow; \r\nuniform sampler2D depthTexture;\r\nuniform mat4 _shadowMap_matrix; \r\nuniform vec4 shadowMap_lightPositionEC; \r\nuniform vec3 shadowMap_lightPositionWC;\r\nuniform vec4 shadowMap_lightDirectionEC;\r\nuniform vec3 shadowMap_lightUp;\r\nuniform vec3 shadowMap_lightDir;\r\nuniform vec3 shadowMap_lightRight;\r\nuniform vec4 shadowMap_normalOffsetScaleDistanceMaxDistanceAndDarkness; \r\nuniform vec4 shadowMap_texelSizeDepthBiasAndNormalShadingSmooth; \r\nvarying vec2 v_textureCoordinates;\r\nvec4 toEye(in vec2 uv, in float depth){\r\n    vec2 xy = vec2((uv.x * 2.0 - 1.0),(uv.y * 2.0 - 1.0));\r\n    vec4 posInCamera =czm_inverseProjection * vec4(xy, depth, 1.0);\r\n    posInCamera =posInCamera / posInCamera.w;\r\n    return posInCamera;\r\n}\r\nfloat getDepth(in vec4 depth){\r\n    float z_window = czm_unpackDepth(depth);\r\n    z_window = czm_reverseLogDepth(z_window);\r\n    float n_range = czm_depthRange.near;\r\n    float f_range = czm_depthRange.far;\r\n    return (2.0 * z_window - n_range - f_range) / (f_range - n_range);\r\n}\r\nfloat _czm_sampleShadowMap(sampler2D shadowMap, vec2 uv){\r\n    return texture2D(shadowMap, uv).r;\r\n}\r\nfloat _czm_shadowDepthCompare(sampler2D shadowMap, vec2 uv, float depth){\r\n    return step(depth, _czm_sampleShadowMap(shadowMap, uv));\r\n}\r\nfloat _czm_shadowVisibility(sampler2D shadowMap, czm_shadowParameters shadowParameters){\r\n    float depthBias = shadowParameters.depthBias;\r\n    float depth = shadowParameters.depth;\r\n    float nDotL = shadowParameters.nDotL;\r\n    float normalShadingSmooth = shadowParameters.normalShadingSmooth;\r\n    float darkness = shadowParameters.darkness;\r\n    vec2 uv = shadowParameters.texCoords;\r\n    depth -= depthBias;\r\n    vec2 texelStepSize = shadowParameters.texelStepSize;\r\n    float radius = 1.0;\r\n    float dx0 = -texelStepSize.x * radius;\r\n    float dy0 = -texelStepSize.y * radius;\r\n    float dx1 = texelStepSize.x * radius;\r\n    float dy1 = texelStepSize.y * radius;\r\n    float visibility = \r\n    (\r\n    _czm_shadowDepthCompare(shadowMap, uv, depth)\r\n    +_czm_shadowDepthCompare(shadowMap, uv + vec2(dx0, dy0), depth) +\r\n    _czm_shadowDepthCompare(shadowMap, uv + vec2(0.0, dy0), depth) +\r\n    _czm_shadowDepthCompare(shadowMap, uv + vec2(dx1, dy0), depth) +\r\n    _czm_shadowDepthCompare(shadowMap, uv + vec2(dx0, 0.0), depth) +\r\n    _czm_shadowDepthCompare(shadowMap, uv + vec2(dx1, 0.0), depth) +\r\n    _czm_shadowDepthCompare(shadowMap, uv + vec2(dx0, dy1), depth) +\r\n    _czm_shadowDepthCompare(shadowMap, uv + vec2(0.0, dy1), depth) +\r\n    _czm_shadowDepthCompare(shadowMap, uv + vec2(dx1, dy1), depth)\r\n    ) * (1.0 / 9.0)\r\n    ;\r\n    return visibility;\r\n}\r\nvec3 pointProjectOnPlane(in vec3 planeNormal, in vec3 planeOrigin, in vec3 point){\r\n    vec3 v01 = point -planeOrigin;\r\n    float d = dot(planeNormal, v01) ;\r\n    return (point - planeNormal * d);\r\n}\r\nfloat ptm(vec3 pt){\r\n    return sqrt(pt.x*pt.x + pt.y*pt.y + pt.z*pt.z);\r\n}\r\nvoid main() \r\n{ \r\n    const float PI = 3.141592653589793;\r\n    vec4 color = texture2D(colorTexture, v_textureCoordinates);\r\n    vec4 currD = texture2D(depthTexture, v_textureCoordinates);\r\n\r\n    // vec4 stcc = texture2D(wishShadow, v_textureCoordinates);\r\n    // gl_FragColor = currD;\r\n    // return;\r\n    if(currD.r>=1.0){\r\n        gl_FragColor = color;\r\n        return;\r\n    }\r\n    \r\n    float depth = getDepth(currD);\r\n    // gl_FragColor = vec4(depth,0.0,0.0,1.0);\r\n    // return;\r\n    // float depth = czm_unpackDepth(texture2D(depthTexture, v_textureCoordinates));\r\n    vec4 positionEC = toEye(v_textureCoordinates, depth);\r\n    vec3 normalEC = vec3(1.0);\r\n    czm_shadowParameters shadowParameters; \r\n    shadowParameters.texelStepSize = shadowMap_texelSizeDepthBiasAndNormalShadingSmooth.xy; \r\n    shadowParameters.depthBias = shadowMap_texelSizeDepthBiasAndNormalShadingSmooth.z; \r\n    shadowParameters.normalShadingSmooth = shadowMap_texelSizeDepthBiasAndNormalShadingSmooth.w; \r\n    shadowParameters.darkness = shadowMap_normalOffsetScaleDistanceMaxDistanceAndDarkness.w; \r\n    shadowParameters.depthBias *= max(depth * 0.01, 1.0); \r\n    vec3 directionEC = normalize(positionEC.xyz - shadowMap_lightPositionEC.xyz); \r\n    float nDotL = clamp(dot(normalEC, -directionEC), 0.0, 1.0); \r\n    vec4 shadowPosition = _shadowMap_matrix * positionEC; \r\n    shadowPosition /= shadowPosition.w; \r\n    if (any(lessThan(shadowPosition.xyz, vec3(0.0))) || any(greaterThan(shadowPosition.xyz, vec3(1.0)))) \r\n    { \r\n        gl_FragColor = color;\r\n        return;\r\n    }\r\n\r\n    //坐标与视点位置距离，大于最大距离则舍弃阴影效果\r\n    vec4 lw = vec4(shadowMap_lightPositionWC,1.0);\r\n    vec4 vw = czm_inverseView* vec4(positionEC.xyz, 1.0);\r\n    if(distance(lw.xyz,vw.xyz)>dis){\r\n        gl_FragColor = color;\r\n        return;\r\n    }\r\n\r\n\r\n    //水平夹角限制\r\n    vec3 ptOnSP = pointProjectOnPlane(shadowMap_lightUp,lw.xyz,vw.xyz);\r\n    directionEC = ptOnSP - lw.xyz;\r\n    float directionECMO = ptm(directionEC.xyz);\r\n    float shadowMap_lightDirMO = ptm(shadowMap_lightDir.xyz);\r\n    float cosJJ = dot(directionEC,shadowMap_lightDir)/(directionECMO*shadowMap_lightDirMO);\r\n    float degJJ = acos(cosJJ)*(180.0 / PI);\r\n    degJJ = abs(degJJ);\r\n    if(degJJ>uHorizontalAngle/2.0){\r\n        gl_FragColor = color;\r\n        return;\r\n    }\r\n\r\n    //垂直夹角限制\r\n    vec3 ptOnCZ = pointProjectOnPlane(shadowMap_lightRight,lw.xyz,vw.xyz);\r\n    vec3 dirOnCZ = ptOnCZ - lw.xyz;\r\n    float dirOnCZMO = ptm(dirOnCZ);\r\n    float cosJJCZ = dot(dirOnCZ,shadowMap_lightDir)/(dirOnCZMO*shadowMap_lightDirMO);\r\n    float degJJCZ = acos(cosJJCZ)*(180.0 / PI);\r\n    degJJCZ = abs(degJJCZ);\r\n    if(degJJCZ>uVerticalAnage/2.0){\r\n        gl_FragColor = color;\r\n        return;\r\n    }\r\n\r\n    shadowParameters.texCoords = shadowPosition.xy; \r\n    shadowParameters.depth = shadowPosition.z; \r\n    shadowParameters.nDotL = nDotL; \r\n    float visibility = _czm_shadowVisibility(wishShadow, shadowParameters); \r\n    if(visibility==1.0){\r\n        gl_FragColor = mix(color,vec4(visibleColor,1.0),mixNum);\r\n    }else{\r\n        // if(abs(shadowPosition.z-0.0)<0.01){\r\n        //     return;\r\n        // }\r\n        gl_FragColor = mix(color,vec4(disVisibleColor,1.0),mixNum);\r\n    }\r\n} "

export default class {
    constructor(viewer, options) {
        this.viewer = viewer;
        this.options = options;

        this.viewer.terrainShadows = Cesium.ShadowMode.ENABLED;
        this.cameraPosition = options.cameraPosition; //相机位置
        this.viewPosition = options.viewPosition; //视点位置

        this._horizontalAngle = Cesium.defaultValue(options.horizontalAngle, 60); //水平张角
        this._verticalAngle = Cesium.defaultValue(options.verticalAngle, 30); //垂直张角
        this._visibleAreaColor = Cesium.defaultValue(options.visibleAreaColor, new Cesium.Color(0, 1, 0)); //可视颜色
        this._hiddenAreaColor = Cesium.defaultValue(options.hiddenAreaColor, new Cesium.Color(1, 0, 0)); //不可视颜色
        this._alpha = Cesium.defaultValue(options.alpha, 0.5);
        this._distance = Cesium.defaultValue(options.distance, 100); //距离  
        this._maximumDistance = Cesium.defaultValue(options.maximumDistance, 5000.0);
        this._offsetHeight = Cesium.defaultValue(options.offsetHeight, 1.5);
        this._debugFrustum = Cesium.defaultValue(options.showFrustum, true); //视椎体显示
        this._show = Cesium.defaultValue(options.show, true); //可视域显示 

        this.init();
    }

    init() {
        this._defaultColorTexture = new Cesium.Texture({ //默认材质
            context: this.viewer.scene.context,
            source: {
                width: 1,
                height: 1,
                arrayBufferView: new Uint8Array([0, 0, 0, 0])
            },
            flipY: false
        });

        if (this.cameraPosition && this.viewPosition) {
            this.addToScene();
        } else {
            this.bindMouseEvent();
        }
    }

    bindMouseEvent() {
        var that = this;
        var viewer = this.viewer;
        var handler = new Cesium.ScreenSpaceEventHandler(this.viewer.scene.canvas);
        handler.setInputAction(function(movement) {
            let cartesian = viewer.scene.pickPosition(movement.position);
            if (!cartesian) {
                cartesian = viewer.scene.camera.pickEllipsoid(movement.position, viewer.scene.globe.ellipsoid);
            }
            if (!cartesian) return;

            if (!that.cameraPosition) {
                //相机位置 
                cartesian = that.getFirstPosition(cartesian, that._offsetHeight); //手动抬高
                that.cameraPosition = cartesian;
            } else if (that.cameraPosition && !that.viewPosition) {
                //长度限制
                var len = Cesium.Cartesian3.distance(that.cameraPosition, cartesian);
                if (len > 5000) {
                    cartesian = that.getOnLinePointByLen(that.cameraPosition, cartesian, 5000);
                }
                that.viewPosition = cartesian;
                that.addToScene();
                that.unbindMouseEvent();
                that.setCursor(false);
            }
        }, Cesium.ScreenSpaceEventType.LEFT_CLICK);

        handler.setInputAction(function(movement) {
            let cartesian = viewer.scene.pickPosition(movement.endPosition);
            if (!cartesian) {
                cartesian = viewer.scene.camera.pickEllipsoid(movement.endPosition, viewer.scene.globe.ellipsoid);
            }
            if (!cartesian) return;
            var cp = that.cameraPosition;
            if (cp) {
                var len = Cesium.Cartesian3.distance(cp, cartesian);
                if (len > 0.1) {
                    if (!that.frustum) {
                        that.addFrustum(cp);
                    }
                }

                if (len > 5000) {
                    cartesian = that.getOnLinePointByLen(cp, cartesian, 5000);
                    that.frustumQuaternion = that.getFrustumQuaternion(cp, cartesian);
                    that.distance = 5000;
                } else {
                    that.frustumQuaternion = that.getFrustumQuaternion(cp, cartesian);
                    that.distance = Number(len.toFixed(1));
                }
            }
        }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);
        this._handler = handler;

        this.setCursor(true);
    }

    unbindMouseEvent() {
        if (this._handler) {
            this._handler.destroy();
            delete this._handler;
        }
        this.setCursor(false);
    }

    addToScene() {
        this.frustumQuaternion = this.getFrustumQuaternion(this.cameraPosition, this.viewPosition);
        this.createShadowMap(this.cameraPosition, this.viewPosition);
        this.addPostProcess();
        if (!this.frustum) this.addFrustum(this.cameraPosition);
        this.viewer.scene.primitives.add(this);
    }

    addFrustum(cpos) {
        this.frustum = this.viewer.entities.add({
            position: cpos,
            orientation: new Cesium.CallbackProperty(e => {
                //转换方向 使其匹配 
                let q = Cesium.Quaternion.fromAxisAngle(new Cesium.Cartesian3(0, 1, 0), Cesium.Math.toRadians(-90));
                return Cesium.Quaternion.multiply(this.frustumQuaternion, q, new Cesium.Quaternion());
            }, false),
            ellipsoid: {
                radii: new Cesium.CallbackProperty(e => {
                    return new Cesium.Cartesian3(this.distance + 1, this.distance + 1, this.distance + 1);
                }, false),
                innerRadii: new Cesium.Cartesian3(0.01, 0.01, 0.01),
                minimumClock: new Cesium.CallbackProperty(e => {
                    return Cesium.Math.toRadians(-(this.verticalAngle / 2 + 1))
                }, false),
                maximumClock: new Cesium.CallbackProperty(e => {
                    return Cesium.Math.toRadians(this.verticalAngle / 2 + 1)
                }, false),
                minimumCone: new Cesium.CallbackProperty(e => {
                    return Cesium.Math.toRadians(90 - this.horizontalAngle / 2)
                }, false),
                maximumCone: new Cesium.CallbackProperty(e => {
                    return Cesium.Math.toRadians(90 + this.horizontalAngle / 2)
                }, false),
                fill: true,
                outline: false,
                material: Cesium.Color.CYAN.withAlpha(0.3),
            },
        });
    }

    removeFrustum() {
        this.viewer.entities.remove(this.frustum);
        this.frustum = undefined;
    }

    createShadowMap(cpos, viewPosition, fq) {
        var camera_pos = cpos;
        var lookat_pos = viewPosition;
        var scene = this.viewer.scene;
        var camera1 = new Cesium.Camera(scene);
        camera1.position = camera_pos;
        camera1.direction = Cesium.Cartesian3.subtract(lookat_pos, camera_pos, new Cesium.Cartesian3(0, 0, 0));
        camera1.up = Cesium.Cartesian3.normalize(camera_pos, new Cesium.Cartesian3(0, 0, 0));

        var far = Number(Cesium.Cartesian3.distance(lookat_pos, camera_pos).toFixed(1));
        this.distance = far;

        camera1.frustum = new Cesium.PerspectiveFrustum({
            fov: Cesium.Math.toRadians(120),
            aspectRatio: scene.canvas.clientWidth / scene.canvas.clientHeight,
            near: 0.1,
            far: 5000
        });

        var isSpotLight = true;
        this.viewShadowMap = new Cesium.ShadowMap({
            lightCamera: camera1,
            enable: false,
            isPointLight: !isSpotLight,
            isSpotLight: isSpotLight,
            cascadesEnabled: false,
            context: scene.context,
            pointLightRadius: far,
            darkness: 1,
            maximumDistance: this._maximumDistance
        });
    }

    addPostProcess() {
        var that = this;
        var bias = that.viewShadowMap._isPointLight ? that.viewShadowMap._pointBias : that.viewShadowMap._primitiveBias;
        this.postProcess = new Cesium.PostProcessStage({
            fragmentShader: _ViewShed3D2,
            uniforms: {
                uVerticalAnage: function uVerticalAnage() {
                    return that.verticalAngle;
                },
                dis: function dis() {
                    return that.distance;
                },
                uHorizontalAngle: function uHorizontalAngle() {
                    return that.horizontalAngle;
                },
                visibleColor: function visibleColor() {
                    return that.visibleAreaColor;
                },
                disVisibleColor: function disVisibleColor() {
                    return that.hiddenAreaColor;
                },
                mixNum: function mixNum() {
                    return that.alpha;
                },
                wishShadow: function wishShadow() {
                    return that.viewShadowMap._shadowMapTexture || that._defaultColorTexture;
                },
                _shadowMap_matrix: function _shadowMap_matrix() {
                    return that.viewShadowMap._shadowMapMatrix;
                },
                shadowMap_lightPositionEC: function shadowMap_lightPositionEC() {
                    return that.viewShadowMap._lightPositionEC;
                },
                shadowMap_lightPositionWC: function shadowMap_lightPositionWC() {
                    return that.viewShadowMap._lightCamera.position;
                },
                shadowMap_lightDirectionEC: function shadowMap_lightDirectionEC() {
                    return that.viewShadowMap._lightDirectionEC;
                },
                shadowMap_lightUp: function shadowMap_lightUp() {
                    return that.viewShadowMap._lightCamera.up;
                },
                shadowMap_lightDir: function shadowMap_lightDir() {
                    return that.viewShadowMap._lightCamera.direction;
                },
                shadowMap_lightRight: function shadowMap_lightRight() {
                    return that.viewShadowMap._lightCamera.right;
                },
                shadowMap_texelSizeDepthBiasAndNormalShadingSmooth: function shadowMap_texelSizeDepthBiasAndNormalShadingSmooth() {
                    var texelStepSize = new Cesium.Cartesian2();
                    texelStepSize.x = 1.0 / that.viewShadowMap._textureSize.x;
                    texelStepSize.y = 1.0 / that.viewShadowMap._textureSize.y;
                    return Cesium.Cartesian4.fromElements(texelStepSize.x, texelStepSize.y, bias.depthBias, bias.normalShadingSmooth, this.combinedUniforms1);
                },
                shadowMap_normalOffsetScaleDistanceMaxDistanceAndDarkness: function shadowMap_normalOffsetScaleDistanceMaxDistanceAndDarkness() {
                    return Cesium.Cartesian4.fromElements(bias.normalOffsetScale, that.viewShadowMap._distance, that.viewShadowMap.maximumDistance, that.viewShadowMap._darkness, this.combinedUniforms2);
                },
                depthTexture1: function depthTexture1() {
                    return that.getSceneDepthTexture(that.viewer);
                }
            }
        });
        this.show && this.viewer.scene.postProcessStages.add(this.postProcess);
    }

    getSceneDepthTexture(viewer) {
        var scene = viewer.scene;
        var environmentState = scene._environmentState;
        var view = scene._view;
        var useGlobeDepthFramebuffer = environmentState.useGlobeDepthFramebuffer;
        var globeFramebuffer = useGlobeDepthFramebuffer ? view.globeDepth.framebuffer : undefined;
        var sceneFramebuffer = view.sceneFramebuffer.getFramebuffer();
        var depthTexture = Cesium.defaultValue(globeFramebuffer, sceneFramebuffer).depthStencilTexture;
        return depthTexture;
    }

    //设置鼠标样式
    setCursor(val) {
        this.viewer._container.style.cursor = val ? 'crosshair' : '';
    }

    //获取四元素 
    getFrustumQuaternion(cpos, viewPosition) {
        //获取相机四元数，用来调整视椎体摆放
        var direction = Cesium.Cartesian3.normalize(Cesium.Cartesian3.subtract(viewPosition, cpos, new Cesium.Cartesian3()), new Cesium.Cartesian3());
        var up = Cesium.Cartesian3.normalize(cpos, new Cesium.Cartesian3());
        var camera = new Cesium.Camera(this.viewer.scene);
        camera.position = cpos;
        camera.direction = direction;
        camera.up = up;
        direction = camera.directionWC;
        up = camera.upWC;
        var right = camera.rightWC;
        var scratchRight = new Cesium.Cartesian3();
        var scratchRotation = new Cesium.Matrix3();
        var scratchOrientation = new Cesium.Quaternion();

        right = Cesium.Cartesian3.negate(right, scratchRight);
        var rotation = scratchRotation;
        Cesium.Matrix3.setColumn(rotation, 0, right, rotation);
        Cesium.Matrix3.setColumn(rotation, 1, up, rotation);
        Cesium.Matrix3.setColumn(rotation, 2, direction, rotation);
        //计算视锥姿态
        var orientation = Cesium.Quaternion.fromRotationMatrix(rotation, scratchOrientation);
        return orientation;
    }

    //获取第一个鼠标点击点（手动加高x米）
    getFirstPosition(position, offsetHeight) {
        const c = Cesium.Cartographic.fromCartesian(position);
        const lon = Cesium.Math.toDegrees(c.longitude);
        const lat = Cesium.Math.toDegrees(c.latitude);
        const height = c.height + offsetHeight;
        return Cesium.Cartesian3.fromDegrees(lon, lat, height);
    }

    getOnLinePointByLen(p1, p2, len, addBS) {
        var mtx4 = Cesium.Transforms.eastNorthUpToFixedFrame(p1);
        var mtx4_inverser = Cesium.Matrix4.inverse(mtx4, new Cesium.Matrix4());
        p1 = Cesium.Matrix4.multiplyByPoint(mtx4_inverser, p1, new Cesium.Cartesian3());
        p2 = Cesium.Matrix4.multiplyByPoint(mtx4_inverser, p2, new Cesium.Cartesian3());

        var substrct = Cesium.Cartesian3.subtract(p2, p1, new Cesium.Cartesian3());

        var dis = Cesium.Cartesian3.distance(p1, p2);
        var scale = len / dis;
        if (addBS) scale += 1;

        var newP = Cesium.Cartesian3.multiplyByScalar(substrct, scale, new Cesium.Cartesian3());
        newP = Cesium.Matrix4.multiplyByPoint(mtx4, newP, new Cesium.Cartesian3());
        return newP;
    }

    update(frameState) {
        this.viewShadowMap && frameState.shadowMaps.push(this.viewShadowMap);
    }

    destroy() {
        this.viewer.terrainShadows = Cesium.ShadowMode.DISABLED;
        this.unbindMouseEvent();

        if (this.postProcess) {
            this.viewer.scene.postProcessStages.remove(this.postProcess);
            delete this.postProcess;
        }
        this.removeFrustum();
        this.viewer.scene.primitives.remove(this);
    }

    remove() {
        this.destroy();
    }

    //定义属性
    get distance() {
        return this._distance;
    }

    set distance(val) {
        this._distance = val;
    }

    get maximumDistance() {
        return this._maximumDistance;
    }

    set maximumDistance(val) {
        this._maximumDistance = val;
    }

    get horizontalAngle() {
        return this._horizontalAngle;
    }

    set horizontalAngle(val) {
        this._horizontalAngle = val;
    }

    get verticalAngle() {
        return this._verticalAngle;
    }

    set verticalAngle(val) {
        this._verticalAngle = val;
    }

    get visibleAreaColor() {
        return this._visibleAreaColor;
    }

    set visibleAreaColor(val) {
        this._visibleAreaColor = val;
    }

    get hiddenAreaColor() {
        return this._hiddenAreaColor;
    }

    set hiddenAreaColor(val) {
        this._hiddenAreaColor = val;
    }

    get alpha() {
        return this._alpha;
    }

    set alpha(val) {
        this._alpha = val;
    }

    get offsetHeight() {
        return this._offsetHeight;
    }

    set offsetHeight(val) {
        this._offsetHeight = val;
    }

    get debugFrustum() {
        return this._debugFrustum;
    }

    set debugFrustum(val) {
        this._debugFrustum = val;
    }

    get show() {
        return this._show;
    }

    set show(val) {
        this._show = val;
    }
}