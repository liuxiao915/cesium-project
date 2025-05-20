import "../XT3dBase/index"
import FloorManager from "../GltfModel/FloorManager"
import RotatingModel from "../GltfModel/RotatingModel"
import { getPlotCode, cartesian3ToCoordinates } from "../PlotBase/PlotBaseUtils"

// 模型标绘
import GltfPlotDraw from "../GltfModel/GltfPlot/PlotDraw"
import GltfPlotEdit from "../GltfModel/GltfPlot/PlotEdit"
import GltfPlotLayer from "../GltfModel/GltfPlot/PlotLayer"

xt3d.GltfModel = {
    FloorManager,
    RotatingModel,
    getPlotCode,
    cartesian3ToCoordinates,

    GltfPlot: {
        PlotDraw: GltfPlotDraw,
        PlotEdit: GltfPlotEdit,
        PlotLayer: GltfPlotLayer
    },
};