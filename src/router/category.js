// 分类路由配置 
var imgPath = "static/images/examples/"
    //基础实例
export let basicExamples = [{
        categoryName: "基础底图",
        items: [{
            path: "/baidumap",
            name: "baidumap",
            component: () =>
                import ('@/views/BasicMaps/BaiduMap'),
            meta: {
                title: "百度地图（偏移）",
                img: imgPath + "/baidumap.jpg",
            }
        }, {
            path: "/baidumap1",
            name: "baidumap1",
            component: () =>
                import ('@/views/BasicMaps/BaiduMap1'),
            meta: {
                title: "百度地图（无偏移）",
                img: imgPath + "/baidumap.jpg",
            }
        }, {
            path: "/arcgismap",
            name: "arcgismap",
            component: () =>
                import ('@/views/BasicMaps/ArcgisMap'),
            meta: {
                title: "ArcGIS地图",
                img: imgPath + "/arcgismaps.jpg",
            }
        }, {
            path: "/mapboxmap",
            name: "mapboxmap",
            component: () =>
                import ('@/views/BasicMaps/MapBoxMap'),
            meta: {
                title: "MapBox地图",
                img: imgPath + "/mapboxmap.jpg",
            }
        }, {
            path: "/gaodemap",
            name: "gaodemap",
            component: () =>
                import ('@/views/BasicMaps/GaodeMap'),
            meta: {
                title: "高德",
                img: imgPath + "/gaodemap.jpg",
            }
        }, {
            path: "/tdtmap",
            name: "tdtmap",
            component: () =>
                import ('@/views/BasicMaps/TdtMap'),
            meta: {
                title: "天地图",
                img: imgPath + "/tdtmap.jpg",
            }
        }, {
            path: "/supermapmap",
            name: "supermapmap",
            component: () =>
                import ('@/views/BasicMaps/SupermapMap'),
            meta: {
                title: "超图",
                img: imgPath + "/supermapmap.jpg",
            }
        }, {
            path: '/singletileimage',
            name: "singletileimage",
            component: () =>
                import ('@/views/BasicMaps/SingleTileImage'),
            meta: {
                title: "本地单张图片",
                img: imgPath + "/singletileimage.jpg",
            }
        }, {
            path: '/localimage',
            name: "localimage",
            component: () =>
                import ('@/views/BasicMaps/LocalImage'),
            meta: {
                title: "本地影像（离线）",
                img: imgPath + "/localimage.jpg",
            }
        }, {
            path: '/baselayerparams',
            name: "baselayerparams",
            component: () =>
                import ('@/views/BasicMaps/BaseLayerParams'),
            meta: {
                title: "底图参数",
                img: imgPath + "/baselayerparams.jpg",
            }
        }, ]
    },
    {
        categoryName: "地形叠加",
        items: [{
            path: "/chinaterrain",
            name: "chinaterrain",
            component: () =>
                import ('@/views/Terrain/ChinaTerrain'),
            meta: {
                title: "中国地形",
                img: imgPath + "/chinater.png",
            }
        }, {
            path: "/arcgisterrain",
            name: "arcgisterrain",
            component: () =>
                import ('@/views/Terrain/ArcgisTerrain'),
            meta: {
                title: "ArcGIS地形",
                img: imgPath + "/arcigster.png",
            }
        }, {
            path: "/localterrain",
            name: "localterrain",
            component: () =>
                import ('@/views/Terrain/LocalTerrain'),
            meta: {
                title: "局部地形（本地）",
                img: imgPath + "/localter.jpg",
            }
        }, {
            path: "/terrainexaggeration",
            name: "terrainexaggeration",
            component: () =>
                import ('@/views/Terrain/TerrainExaggeration'),
            meta: {
                title: "地形夸张",
                img: imgPath + "/terrainexaggeration.jpg",
            }
        }, ]
    }, {
        categoryName: "点状对象",
        items: [{
            path: "/pointcluster1",
            name: "pointcluster1",
            component: () =>
                import ('@/views/PointObject/PointCluster1'),
            meta: {
                title: "Cesium点聚合1",
                img: imgPath + "/cluser1.gif",
            }
        }, {
            path: "/pointcluster2",
            name: "pointcluster2",
            component: () =>
                import ('@/views/PointObject/PointCluster2'),
            meta: {
                title: "Cesium点聚合2",
                img: imgPath + "/cluser2.gif",
            }
        }, {
            path: "/pointcluster3",
            name: "pointcluster3",
            component: () =>
                import ('@/views/PointObject/PointCluster3'),
            meta: {
                title: "Cesium点聚合3",
                img: imgPath + "/cluser3.gif",
            }
        }, {
            path: "/pointcluster4",
            name: "pointcluster4",
            component: () =>
                import ('@/views/PointObject/PointCluster4'),
            meta: {
                title: "Cesium点聚合4",
                img: imgPath + "/cluser4.gif",
            }
        }, {
            path: "/pointcluster5",
            name: "pointcluster5",
            component: () =>
                import ('@/views/PointObject/PointCluster5'),
            meta: {
                title: "Cesium点聚合5",
                img: imgPath + "/cluser5.gif",
            }
        }, {
            path: '/billboardgif',
            name: "billboardgif",
            component: () =>
                import ('@/views/PointObject/BillboardGif'),
            meta: {
                title: "Billboard加载Gif图片",
                img: imgPath + "/bgif.gif",
            }
        }, {
            path: "/alertmarker",
            name: "alertmarker",
            component: () =>
                import ('@/views/PointObject/AlertMarker'),
            meta: {
                title: "Cesium 闪烁点",
                img: imgPath + "/alertmarker.gif",
            }
        }, {
            path: '/pointprimitives',
            name: "pointprimitives",
            component: () =>
                import ('@/views/PointObject/PointPrimitives'),
            meta: {
                title: "Primitives加载大量图标点",
                img: imgPath + "/pointprimitives.jpg",
            }
        }, {
            path: '/divpoint',
            name: "divpoint",
            component: () =>
                import ('@/views/PointObject/DivPoint'),
            meta: {
                title: "div文本点",
                img: imgPath + "/divpoint.jpg",
            }
        }, {
            path: '/hotspotboard',
            name: "hotspotboard",
            component: () =>
                import ('@/views/PointObject/HotSpotBoard'),
            meta: {
                title: "热点面板文本",
                img: imgPath + "/hotspotboard.jpg",
            }
        }, {
            path: '/primitivelabelcol',
            name: "primitivelabelcol",
            component: () =>
                import ('@/views/PointObject/PrimitiveLabelCol'),
            meta: {
                title: "图标点+文字(primitive方式)",
                img: imgPath + "/labelbillboardcol.jpg",
            }
        }, {
            path: '/dynamicdivlabel',
            name: "dynamicdivlabel",
            component: () =>
                import ('@/views/PointObject/DynamicDivLabel'),
            meta: {
                title: "动态文本标记",
                img: imgPath + "/dynamicdivlabel.gif",
            }
        }, {
            path: '/billboardplane',
            name: "billboardplane",
            component: () =>
                import ('@/views/PointObject/BillboardPlane'),
            meta: {
                title: "图片+canvas画图billboard文字动画",
                img: imgPath + "/billboardplane.gif",
            }
        }, {
            path: '/pointsamplelabel',
            name: "pointsamplelabel",
            component: () =>
                import ('@/views/PointObject/SampleLabel'),
            meta: {
                title: "简单标注",
                img: imgPath + "/pointsamplelabel.jpg",
            }

        }, {
            path: '/pointgradientlabel',
            name: "pointgradientlabel",
            component: () =>
                import ('@/views/PointObject/GradientLabel'),
            meta: {
                title: "简单渐变标注",
                img: imgPath + "/pointsgradientlabel.jpg",
            }

        }, {
            path: '/pointerectlabel',
            name: "pointerectlabel",
            component: () =>
                import ('@/views/PointObject/ErectLabel'),
            meta: {
                title: "竖立文本标注",
                img: imgPath + "/pointerectlabel.png",
            }

        }, {
            path: '/bouncemarker',
            name: "bouncemarker",
            component: () =>
                import ('@/views/PointObject/BounceMarker'),
            meta: {
                title: "弹跳点动画（billboard）",
                img: imgPath + "/bouncemarker.gif",
            }

        }, {
            path: '/liquidfill',
            name: "liquidfill",
            component: () =>
                import ('@/views/PointObject/Liquidfill'),
            meta: {
                title: "水球图",
                img: imgPath + "/liquidfill.jpg",
            }

        }, {
            path: '/floatmarker',
            name: "floatmarker",
            component: () =>
                import ('@/views/PointObject/FloatMarker'),
            meta: {
                title: "浮动点",
                img: imgPath + "/floatmarker.jpg",
            }

        }]
    },
    {
        categoryName: "线状对象",
        items: [{
            path: "/polylinedynamic",
            name: "polylinedynamic",
            component: () =>
                import ('@/views/PolylineObject/PolylineDynamic'),
            meta: {
                title: "动态线",
                img: imgPath + "/polylinedynamic.gif",
            }
        }, {
            path: "/polylinemigrate",
            name: "polylinemigrate",
            component: () =>
                import ('@/views/PolylineObject/PolylineMigrate'),
            meta: {
                title: "迁徙线效果",
                img: imgPath + "/polylinemigrate.gif",
            }
        }, {
            path: '/glowline',
            name: "/glowline",
            component: () =>
                import ('@/views/PolylineObject/GlowLine'),
            meta: {
                title: "光晕线",
                img: imgPath + "/glowline.jpg",
            }
        }, {
            path: '/polylineenergytrans',
            name: "/polylineenergytrans",
            component: () =>
                import ('@/views/PolylineObject/PolylineEnergyTrans'),
            meta: {
                title: "动态传输线",
                img: imgPath + "/polylineenergytrans.gif",
            }
        }, {
            path: '/earthtopo',
            name: "/earthtopo",
            component: () =>
                import ('@/views/PolylineObject/EarthTopo'),
            meta: {
                title: "地球拓扑",
                img: imgPath + "/earthtopo.jpg",
            }
        }, {
            path: '/polylinetrail',
            name: "/polylinetrail",
            component: () =>
                import ('@/views/PolylineObject/PolylineTrail'),
            meta: {
                title: "尾迹线",
                img: imgPath + "/polylinetrail.gif",
            }
        }, {
            path: '/polylinelighting',
            name: "/polylinelighting",
            component: () =>
                import ('@/views/PolylineObject/PolylineLighting'),
            meta: {
                title: "发光线（材质）",
                img: imgPath + "/polylinelighting.jpg",
            }
        }, {
            path: '/bjbuslines',
            name: "/bjbuslines",
            component: () =>
                import ('@/views/PolylineObject/BjBusLines'),
            meta: {
                title: "北京公交线路（entity+自定义材质）",
                img: imgPath + "/bjbuslines.gif",
            }
        }, {
            path: '/odlinematerial',
            name: "/odlinematerial",
            component: () =>
                import ('@/views/PolylineObject/BjBusLinesPrimitive'),
            meta: {
                title: "北京公交线路（primitive+自定义材质）",
                img: imgPath + "/odlinematerial.gif",
            }
        }, {
            path: '/polylinevolumetrial',
            name: "/polylinevolumetrial",
            component: () =>
                import ('@/views/PolylineObject/PolylineVolumeTrial'),
            meta: {
                title: "管道流动",
                img: imgPath + "/polylinevolumetrial.gif",
            }
        }, {
            path: '/polylinesprite',
            name: "/polylinesprite",
            component: () =>
                import ('@/views/PolylineObject/PolylineSprite'),
            meta: {
                title: "精灵线",
                img: imgPath + "/polylinesprite.gif",
            }
        }, {
            path: '/polylineflying',
            name: "/polylineflying",
            component: () =>
                import ('@/views/PolylineObject/PolylineFlying'),
            meta: {
                title: "飞线",
                img: imgPath + "/polylineflying.gif",
            }
        }, {
            path: '/flypath',
            name: "/flypath",
            component: () =>
                import ('@/views/PolylineObject/Flypath'),
            meta: {
                title: "绕圈巡航",
                img: imgPath + "/flypath.gif",
            }
        }, {
            path: '/flypath1',
            name: "/flypath1",
            component: () =>
                import ('@/views/PolylineObject/Flypath1'),
            meta: {
                title: "动态轨迹线",
                img: imgPath + "/flypath1.jpg",
            }
        }, {
            path: '/flowmaterial',
            name: "/flowmaterial",
            component: () =>
                import ('@/views/PolylineObject/FlowMaterial'),
            meta: {
                title: "流动材质应用",
                img: imgPath + "/flowmaterial.jpg",
            }
        }, {
            path: '/polylinesuper',
            name: "/polylinesuper",
            component: () =>
                import ('@/views/PolylineObject/PolylineSuper'),
            meta: {
                title: "超级线",
                img: imgPath + "/polylinesuper.gif",
            }
        }, {
            path: '/riversystem',
            name: "/riversystem",
            component: () =>
                import ('@/views/PolylineObject/RiverSystem'),
            meta: {
                title: "水系效果",
                img: imgPath + "/riversystem.gif",
            }
        }]
    },
    {
        categoryName: "面状对象",
        items: [{
            path: "/areagradient",
            name: "areagradient",
            component: () =>
                import ('@/views/PolygonObject/AreaGradient'),
            meta: {
                title: "区域渐变",
                img: imgPath + "/areagradient.png",
            }
        }, {
            path: "/arealabel",
            name: "arealabel",
            component: () =>
                import ('@/views/PolygonObject/AreaLabel'),
            meta: {
                title: "区域标注",
                img: imgPath + "/arealabel.jpg",
            }
        }, {
            path: "/watermaterial",
            name: "watermaterial",
            component: () =>
                import ('@/views/PolygonObject/WaterMaterial'),
            meta: {
                title: "动态水面",
                img: imgPath + "/water.gif",
            }
        }, {
            path: "/heatmap3d",
            name: "heatmap3d",
            component: () =>
                import ('@/views/PolygonObject/Heatmap3D'),
            meta: {
                title: "热力图",
                img: imgPath + "/heatmap.jpg",
            }
        }, {
            path: '/regionmask',
            name: "regionmask",
            component: () =>
                import ('@/views/PolygonObject/RegionMask'),
            meta: {
                title: "绘制反选遮罩",
                img: imgPath + "/regionmask.jpg",
            }
        }]
    },
    {
        categoryName: "墙体对象",
        items: [{
            path: "/dynamicwall",
            name: "dynamicwall",
            component: () =>
                import ('@/views/WallObject/dynamicwall'),
            meta: {
                title: "普通动态墙",
                img: imgPath + "/dynamicwall1.gif",
            }
        }, {
            path: "/flowwall",
            name: "flowwall",
            component: () =>
                import ('@/views/WallObject/FlowWall'),
            meta: {
                title: "高级动态墙",
                img: imgPath + "/dynamicwall2.gif",
            }
        }, {
            path: "/justwall",
            name: "justwall",
            component: () =>
                import ('@/views/WallObject/JustWall'),
            meta: {
                title: "规则墙",
                img: imgPath + "/justwall.jpg",
            }
        }, {
            path: "/circlewall",
            name: "circlewall",
            component: () =>
                import ('@/views/WallObject/CircleWall'),
            meta: {
                title: "圆形墙",
                img: imgPath + "/circlewall.jpg",
            }
        }, {
            path: "/diffwall",
            name: "diffwall",
            component: () =>
                import ('@/views/WallObject/DiffWall'),
            meta: {
                title: "扩散墙",
                img: imgPath + "/diffwall.gif",
            }
        }, {

            path: "/circlediffwallprimitive",
            name: "circlediffwallprimitive",
            component: () =>
                import ('@/views/WallObject/CircleDiffWallPrimitive'),
            meta: {
                title: "圆形扩散墙(Primitive)",
                img: imgPath + "/circlediffwallprimitive.png",
            }
        }, {
            path: '/wallhighlighteffect',
            name: "wallhighlighteffect",
            component: () =>
                import ('@/views/WallObject/WallHighlight'),
            meta: {
                title: "边界围栏",
                img: imgPath + "/wallhighlight.png",
            }
        }, {
            path: '/serratedwall',
            name: "serratedwall",
            component: () =>
                import ('@/views/WallObject/SerratedWall'),
            meta: {
                title: "锯齿围栏",
                img: imgPath + "/serratedwall.gif",
            }
        }]
    }, {
        categoryName: "标注标绘",
        items: [{
            path: "/entitydraw",
            name: "entitydraw",
            component: () =>
                import ('@/views/LabelPlotting/EntityDraw'),
            meta: {
                title: "点线面绘制",
                img: imgPath + "/entitydraw.jpg",
            }
        }, {
            path: "/entityedit",
            name: "entityedit",
            component: () =>
                import ('@/views/LabelPlotting/EntityEdit'),
            meta: {
                title: "点线面编辑",
                img: imgPath + "/entityedit.jpg",
            }
        }, {
            path: "/entitydrawext",
            name: "entitydrawext",
            component: () =>
                import ('@/views/LabelPlotting/EntityDrawExt'),
            meta: {
                title: "点线面绘制扩展",
                img: imgPath + "/entityeditext.jpg",
            }
        }, {
            path: "/entityeditext",
            name: "entityeditext",
            component: () =>
                import ('@/views/LabelPlotting/EntityEditExt'),
            meta: {
                title: "点线面编辑扩展",
                img: imgPath + "/entityeditext.jpg",
            }
        }, {
            path: "/militaryplotdraw",
            name: "militaryplotdraw",
            component: () =>
                import ('@/views/LabelPlotting/MilitaryPlotDraw'),
            meta: {
                title: "军事标绘绘制",
                img: imgPath + "/militaryplotdraw.jpg",
            }
        }, {
            path: "/militaryplotedit",
            name: "militaryplotedit",
            component: () =>
                import ('@/views/LabelPlotting/MilitaryPlotEdit'),
            meta: {
                title: "军事标绘编辑",
                img: imgPath + "/militaryplotedit.jpg",
            }
        }, {
            path: "/htmlplot",
            name: "htmlplot",
            component: () =>
                import ('@/views/LabelPlotting/HtmlPlot'),
            meta: {
                title: "自定义html标注（含编辑）",
                img: imgPath + "/htmlplot.gif",
            }
        }, {
            path: "/hedronplot",
            name: "hedronplot",
            component: () =>
                import ('@/views/LabelPlotting/HedronPlot'),
            meta: {
                title: "体对象标绘",
                img: imgPath + "/hedronplot.png",
            }
        }, {
            path: "/regionlabel",
            name: "regionlabel",
            component: () =>
                import ('@/views/LabelPlotting/RegionLabel'),
            meta: {
                title: "行政区标注",
                img: imgPath + "/regionlabel.jpg",
            }
        }, {
            path: "/textmap",
            name: "textmap",
            component: () =>
                import ('@/views/LabelPlotting/TextMap'),
            meta: {
                title: "文字贴图（含编辑）",
                img: imgPath + "/textmap.jpg",
            }
        }, {
            path: "/ledtext",
            name: "ledtext",
            component: () =>
                import ('@/views/LabelPlotting/LedText'),
            meta: {
                title: "LED文本",
                img: imgPath + "/ledtext.jpg",
            }
        }]
    }, {
        categoryName: "统计图表",
        items: [{
            path: '/stackgraphic',
            name: "/stackgraphic",
            component: () =>
                import ('@/views/DataStatistics/StackGraphic'),
            meta: {
                title: "堆叠图形",
                img: imgPath + "/stackgraphic.jpg",
            }
        }, {
            path: '/demographic',
            name: "/demographic",
            component: () =>
                import ('@/views/DataStatistics/Demographic'),
            meta: {
                title: "柱状人口统计（动画）",
                img: imgPath + "/demographic.gif",
            }
        }, {
            path: "/chartwindow",
            name: "chartwindow",
            component: () =>
                import ('@/views/DataStatistics/ChartWindow'),
            meta: {
                title: "图表窗口",
                img: imgPath + "/chartwindow.jpg",
            }
        }, ]
    },
    {
        categoryName: "空间分析",
        items: [{
            path: "/limitheight",
            name: "limitheight",
            component: () =>
                import ('@/views/SpatialAnalysis/LimitHeight'),
            meta: {
                title: "限高分析",
                img: imgPath + "/limitheight.jpg",
            }
        }, {
            path: "/sightline",
            name: "sightline",
            component: () =>
                import ('@/views/SpatialAnalysis/SightLine'),
            meta: {
                title: "通视分析",
                img: imgPath + "/sightline.jpg",
            }
        }, {
            path: "/viewshed3d",
            name: "viewshed3d",
            component: () =>
                import ('@/views/SpatialAnalysis/ViewShed3D'),
            meta: {
                title: "可视域分析",
                img: imgPath + "/viewshed.jpg",
            }
        }, {
            path: '/viewshedext',
            name: "viewshedext",
            component: () =>
                import ('@/views/SpatialAnalysis/ViewShedExt'),
            meta: {
                title: "可视域分析2",
                img: imgPath + "/viewshedext.jpg",
            }
        }, {
            path: "/skyline",
            name: "skyline",
            component: () =>
                import ('@/views/SpatialAnalysis/Skyline'),
            meta: {
                title: "天际线描边",
                img: imgPath + "/skyline.png",
            }
        }, {
            path: "/bufferanalysis",
            name: "bufferanalysis",
            component: () =>
                import ('@/views/SpatialAnalysis/BufferAnalysis'),
            meta: {
                title: "缓冲区分析",
                img: imgPath + "/buffer.jpg",
            }
        }]
    },
    {
        categoryName: "开挖效果",
        items: [{
            path: '/surfaceexcavate',
            name: "surfaceexcavate",
            component: () =>
                import ('@/views/ExcavateAnalysis/SurfaceExcavate'),
            meta: {
                title: "地表开挖（材质贴图）",
                img: imgPath + "/surfaceexcavate.jpg",
            }
        }, {
            path: '/terrainexcavate',
            name: "terrainexcavate",
            component: () =>
                import ('@/views/ExcavateAnalysis/TerrainExcavate'),
            meta: {
                title: "地形开挖（材质贴图）",
                img: imgPath + "/terrainexcavate.png",
            }
        }, {
            path: '/stratumexcavate',
            name: "/stratumexcavate",
            component: () =>
                import ('@/views/ExcavateAnalysis/StratumExcavate'),
            meta: {
                title: "矿区岩层效果",
                img: imgPath + "/stratumexcavate.jpg",
            }
        }, ]
    },
    {
        categoryName: "场景工具",
        items: [{
            path: "/measuretool",
            name: "measuretool",
            component: () =>
                import ('@/views/Map3dTools/Measure'),
            meta: {
                title: "测量工具",
                img: imgPath + "/measure.jpg",
            }
        }, {
            path: "/pickposition",
            name: "pickposition",
            component: () =>
                import ('@/views/Map3dTools/PositionPick'),
            meta: {
                title: "位置拾取工具",
                img: imgPath + "/positioinpick.gif",
            }
        }]
    },
    {
        categoryName: "GLTF模型编辑控制",
        items: [{
            path: "/gltfplotdraw",
            name: "gltfplotdraw",
            component: () =>
                import ('@/views/GltfModel/GltfPlotDraw'),
            meta: {
                title: "gltf标绘绘制",
                img: imgPath + "/gltfplotdraw.gif",
            }
        }, {
            path: "/gltfplotedit",
            name: "gltfplotedit",
            component: () =>
                import ('@/views/GltfModel/GltfPlotEdit'),
            meta: {
                title: "gltf标绘编辑",
                img: imgPath + "/gltfplotedit.gif",
            }
        }, {
            path: '/floormanager',
            name: "floormanager",
            component: () =>
                import ('@/views/GltfModel/FloorManager'),
            meta: {
                title: "模型展开动画",
                img: imgPath + "/floormanager.gif",
            }
        }, {
            path: '/rotatingmodel',
            name: "rotatingmodel",
            component: () =>
                import ('@/views/GltfModel/RotatingModel'),
            meta: {
                title: "模型自旋转",
                img: imgPath + "/rotatingmodel.gif",
            }
        }, ]
    },
    {
        categoryName: "视频应用",
        items: [{
            path: '/videoadjust',
            name: "videoadjust",
            component: () =>
                import ('@/views/VideoPlugin/VideoAdjust'),
            meta: {
                title: "视频贴图参数调整",
                img: imgPath + "/videoadjust.gif",
            }
        }, {
            path: '/videofusion',
            name: "videofusion",
            component: () =>
                import ('@/views/VideoPlugin/VideoFusion'),
            meta: {
                title: "视频融合",
                img: imgPath + "/videofuse.gif",
            }
        }, {
            path: '/commonvideowindow',
            name: "commonvideowindow",
            component: () =>
                import ('@/views/VideoPlugin/CommonVideoWindow'),
            meta: {
                title: "视频窗口（普通视频）",
                img: imgPath + "/commonvideowindow.gif",
            }
        }, {
            path: '/rtmpvideowindow',
            name: "rtmpvideowindow",
            component: () =>
                import ('@/views/VideoPlugin/RtmpVideoWindow'),
            meta: {
                title: "视频窗口（rtmp视频）",
                img: imgPath + "/rtmpvideowindow.gif",
            }
        }, {
            path: '/hlsvideowindow',
            name: "hlsvideowindow",
            component: () =>
                import ('@/views/VideoPlugin/HlsVideoWindow'),
            meta: {
                title: "视频窗口（hls视频）",
                img: imgPath + "/hlsvideowindow.gif",
            }
        }, {
            path: '/videowall',
            name: "videowall",
            component: () =>
                import ('@/views/VideoPlugin/VideoWall'),
            meta: {
                title: "视频墙（含编辑）",
                img: imgPath + "/videowall.gif",
            }
        }, {
            path: '/hlsvideofusion',
            name: "hlsvideofusion",
            component: () =>
                import ('@/views/VideoPlugin/HlsVideoFusion'),
            meta: {
                title: "视频融合（Hls协议）",
                img: imgPath + "/hlsvideofusion.gif",
            }
        }, {
            path: '/videoplane',
            name: "videoplane",
            component: () =>
                import ('@/views/VideoPlugin/VideoPlane'),
            meta: {
                title: "视频投射",
                img: imgPath + "/videoplane.jpg",
            }
        }]
    },
    {
        categoryName: "水利水域",
        items: [{
            path: '/dynamicwater',
            name: "dynamicwater",
            component: () =>
                import ('@/views/WaterPlugin/WaterArea'),
            meta: {
                title: "动态水域",
                img: imgPath + "/dynamicwater.gif",
            }
        }, {
            path: '/waterspout',
            name: "waterspout",
            component: () =>
                import ('@/views/WaterPlugin/WaterSpout'),
            meta: {
                title: "水闸放水效果",
                img: imgPath + "/waterspout.gif",
            }
        }, {
            path: '/floodanalysis',
            name: "floodanalysis",
            component: () =>
                import ('@/views/WaterPlugin/FloodAnalysis'),
            meta: {
                title: "淹没效果",
                img: imgPath + "/floodanalysis.gif",
            }
        }, {
            path: '/dynamicriver',
            name: "dynamicriver",
            component: () =>
                import ('@/views/WaterPlugin/DynamicRiver'),
            meta: {
                title: "动态河流",
                img: imgPath + "/dynamicriver.gif",
            }
        }]
    },
    {
        categoryName: "场景控制",
        items: [{
            path: "/scenetofile",
            name: "scenetofile",
            component: () =>
                import ('@/views/Scene3dDominate/SceneToFile'),
            meta: {
                title: "场景出图（导出图片）",
                img: imgPath + "/scenetofile.jpg",
            }
        }, {
            path: '/skybox',
            name: "skybox",
            component: () =>
                import ('@/views/Scene3dDominate/SkyBox'),
            meta: {
                title: "自定义天空盒",
                img: imgPath + "/skybox.jpg",
            }
        }, {
            path: '/custombackgroundimg',
            name: "custombackgroundimg",
            component: () =>
                import ('@/views/Scene3dDominate/CustomBgImage'),
            meta: {
                title: "自定义空间背景",
                img: imgPath + "/custombackgroundimg.png",
            }
        }, {
            path: '/bloom',
            name: "bloom",
            component: () =>
                import ('@/views/Scene3dDominate/Bloom'),
            meta: {
                title: "场景泛光",
                img: imgPath + "/bloom.jpg",
            }
        }, {
            path: '/weathereffect',
            name: "weathereffect",
            component: () =>
                import ('@/views/Scene3dDominate/WeatherEffect'),
            meta: {
                title: "雨雪雾天气效果",
                img: imgPath + "/weathereffect.jpg",
            }
        }, {
            path: '/dynamiccloud',
            name: "dynamiccloud",
            component: () =>
                import ('@/views/Scene3dDominate/DynamicCloud'),
            meta: {
                title: "云层",
                img: imgPath + "/dynamiccloud.gif",
            }
        }, {
            path: '/earthcolor',
            name: "earthcolor",
            component: () =>
                import ('@/views/Scene3dDominate/EarthColor'),
            meta: {
                title: "纯色地球",
                img: imgPath + "/earthcolor.jpg",
            }
        }, {
            path: '/dayandnight',
            name: "dayandnight",
            component: () =>
                import ('@/views/Scene3dDominate/DayAndNight'),
            meta: {
                title: "昼夜",
                img: imgPath + "/dayandnight.png",
            }
        }, {
            path: '/underground',
            name: "underground",
            component: () =>
                import ('@/views/Scene3dDominate/UnderGround'),
            meta: {
                title: "地表透明（地下模式）",
                img: imgPath + "/underground.jpg",
            }
        }, {
            path: '/maplink23d',
            name: "maplink23d",
            component: () =>
                import ('@/views/Scene3dDominate/MapLink23d'),
            meta: {
                title: "二三维联动（基于openlayers)",
                img: imgPath + "/maplink23d.jpg",
            }
        }, {
            path: '/mousedownview',
            name: "mousedownview",
            component: () =>
                import ('@/views/Scene3dDominate/MouseDownView'),
            meta: {
                title: "鼠标按下效果",
                img: imgPath + "/mousedownview.jpg",
            }
        }, {
            path: '/divmask',
            name: "divmask",
            component: () =>
                import ('@/views/Scene3dDominate/DivMask'),
            meta: {
                title: "界面蒙板",
                img: imgPath + "/gradientmask.jpg",
            }
        }, {
            path: '/outlineeffect',
            name: "outlineeffect",
            component: () =>
                import ('@/views/Scene3dDominate/OutlineEffect'),
            meta: {
                title: "对象描边",
                img: imgPath + "/outlineeffect.jpg",
            }
        }, {
            path: '/nightvisioneffect',
            name: "nightvisioneffect",
            component: () =>
                import ('@/views/Scene3dDominate/NightVisionEffect'),
            meta: {
                title: "夜视效果",
                img: imgPath + "/nightvisioneffect.jpg",
            }
        }, {
            path: '/blackandwhiteeffect',
            name: "blackandwhiteeffect",
            component: () =>
                import ('@/views/Scene3dDominate/BlackAndWhiteEffect'),
            meta: {
                title: "黑白效果",
                img: imgPath + "/blackandwhiteeffect.jpg",
            }
        }, {
            path: '/mosaiceffect',
            name: "mosaiceffect",
            component: () =>
                import ('@/views/Scene3dDominate/MosaicEffect'),
            meta: {
                title: "马赛克效果",
                img: imgPath + "/mosaiceffect.jpg",
            }
        }, {
            path: '/depthofFieldeffect',
            name: "depthofFieldeffect",
            component: () =>
                import ('@/views/Scene3dDominate/DepthOfFieldEffect'),
            meta: {
                title: "景深效果",
                img: imgPath + "/depthofFieldeffect.jpg",
            }
        }]
    }, {
        categoryName: "场景控件",
        items: [{
            path: '/positioninfostatusbar',
            name: "positioninfostatusbar",
            component: () =>
                import ('@/views/Scene3dControls/PositionInfoStatusBar'),
            meta: {
                title: "位置信息状态栏控件",
                img: imgPath + "/position_status_bar.jpg",
            }
        }, {
            path: '/navigation',
            name: "navigation",
            component: () =>
                import ('@/views/Scene3dControls/CesiumNavigation'),
            meta: {
                title: "导航控件",
                img: imgPath + "/navigation.jpg",
            }
        }, {
            path: '/scenetooltip',
            name: "scenetooltip",
            component: () =>
                import ('@/views/Scene3dControls/SceneTooltip'),
            meta: {
                title: "Tooltip鼠标移入信息",
                img: imgPath + "/tooltip.gif",
            }
        }, {
            path: '/overviewmap',
            name: "overviewmap",
            component: () =>
                import ('@/views/Scene3dControls/OverviewMap'),
            meta: {
                title: "鹰眼地图（基于openlayers）",
                img: imgPath + "/overviewmap.jpg",
            }
        }, {
            path: '/imagelayersplit',
            name: "imagelayersplit",
            component: () =>
                import ('@/views/Scene3dControls/ImageLayerSplit'),
            meta: {
                title: "地图卷帘对比",
                img: imgPath + "/imagelayersplit.gif",
            }
        }, {
            path: '/viewerlink',
            name: "viewerlink",
            component: () =>
                import ('@/views/Scene3dControls/ViewerLink'),
            meta: {
                title: "双屏对比",
                img: imgPath + "/viewersync.jpg",
            }
        }, {
            path: '/loadingmask',
            name: "loadingmask",
            component: () =>
                import ('@/views/Scene3dControls/LoadingMask'),
            meta: {
                title: "加载遮罩",
                img: imgPath + "/loadingmask.png",
            }
        }, ]
    },
    {
        categoryName: "相机及视角",
        items: [{
            path: '/startanimation',
            name: "startanimation",
            component: () =>
                import ('@/views/CameraDominate/StartAnimation'),
            meta: {
                title: "开场动画",
                img: imgPath + "/globerotate.gif",
            }
        }, {
            path: '/limitcamera',
            name: "limitcamera",
            component: () =>
                import ('@/views/CameraDominate/LimitCamera'),
            meta: {
                title: "限定视角范围",
                img: imgPath + "/limitcamera.jpg",
            }
        }, {
            path: '/bookmark',
            name: "bookmark",
            component: () =>
                import ('@/views/CameraDominate/BookMark'),
            meta: {
                title: "书签管理",
                img: imgPath + "/bookmark.jpg",
            }
        }, {
            path: '/globerotate',
            name: "globerotate",
            component: () =>
                import ('@/views/CameraDominate/GlobeRotate'),
            meta: {
                title: "旋转的地球",
                img: imgPath + "/globerotate.gif",
            }
        }, {
            path: '/windingpoint',
            name: "windingpoint",
            component: () =>
                import ('@/views/CameraDominate/WindingPoint'),
            meta: {
                title: "绕点旋转",
                img: imgPath + "/windingpoint.gif",
            }
        }, {
            path: '/aroundpoint',
            name: "aroundpoint",
            component: () =>
                import ('@/views/CameraDominate/AroundPoint'),
            meta: {
                title: "原地四周旋转",
                img: imgPath + "/aroundpoint.gif",
            }
        }, {
            path: '/centerposition',
            name: "centerposition",
            component: () =>
                import ('@/views/CameraDominate/CenterPosition'),
            meta: {
                title: "视角中心点",
                img: imgPath + "/centerposition.jpg",
            }
        }, {
            path: '/pickcamera',
            name: "pickcamera",
            component: () =>
                import ('@/views/CameraDominate/PickCamera'),
            meta: {
                title: "相机视角参数拾取",
                img: imgPath + "/pickcamera.jpg",
            }
        }]
    }, {
        categoryName: "Echarts可视化支持",
        items: [{
            path: "/echartslayermigrate1",
            name: "echartslayermigrate1",
            component: () =>
                import ('@/views/EchartsLayer/EchartsLayer_Migrate1'),
            meta: {
                title: "Echarts 迁徙图1",
                img: imgPath + "/echartmigrater1.gif",
            }
        }, {
            path: "/echartslayermigrate2",
            name: "echartslayermigrate2",
            component: () =>
                import ('@/views/EchartsLayer/EchartsLayer_Migrate2'),
            meta: {
                title: "Echarts 迁徙图2",
                img: imgPath + "/echartmigrater2.gif",
            }
        }, {
            path: "/echartslayermigrate3",
            name: "echartslayermigrate3",
            component: () =>
                import ('@/views/EchartsLayer/EchartsLayer_Migrate3'),
            meta: {
                title: "Echarts 迁徙图3",
                img: imgPath + "/echartslayermigrate3.jpg",
            }
        }, {
            path: "/echartslayerscatter",
            name: "echartslayerscatter",
            component: () =>
                import ('@/views/EchartsLayer/EchartsLayer_Scatter'),
            meta: {
                title: "Echarts 散点图",
                img: imgPath + "/echartscatter.gif",
            }
        }, {
            path: "/echartslayerinflow",
            name: "echartslayerinflow",
            component: () =>
                import ('@/views/EchartsLayer/EchartsLayer_Inflow'),
            meta: {
                title: "Echarts 流入线",
                img: imgPath + "/echartinflow.gif",
            }
        }, {
            path: "/echartslayeroutflow",
            name: "echartslayeroutflow",
            component: () =>
                import ('@/views/EchartsLayer/EchartsLayer_Outflow'),
            meta: {
                title: "Echarts 流出线",
                img: imgPath + "/echartoutflow.gif",
            }
        }, ]
    },
]