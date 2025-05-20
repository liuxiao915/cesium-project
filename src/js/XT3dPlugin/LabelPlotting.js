import "../XT3dBase/index"
import EntityDraw from "../LabelPlotting/EntityDraw"
import EntityEdit from '../LabelPlotting/EntityEdit'

import ShulieText from '../LabelPlotting/ShulieText'
import LedText from '../LabelPlotting/LedText'


import { getPlotCode, cartesian3ToCoordinates } from "../PlotBase/PlotBaseUtils"

//军事标绘
import MilitaryPlotDraw from "../LabelPlotting/MilitaryPlot/PlotDraw"
import MilitaryPlotEdit from "../LabelPlotting/MilitaryPlot/PlotEdit"
import MilitaryPlotLayer from "../LabelPlotting/PlotLayer/MilitaryPlot"

//html标绘 
import HtmlPlotEdit from "../LabelPlotting/HtmlPlot/PlotEdit"
import HtmlPlotLayer from "../LabelPlotting/PlotLayer/HtmlPlot"

//体对象标绘 
import HedronPlotDraw from "../LabelPlotting/HedronPlot/PlotDraw"
import HedronPlotEdit from "../LabelPlotting/HedronPlot/PlotEdit"
import HedronPlotLayer from "../LabelPlotting/PlotLayer/HedronPlot"


import TextMapPlotDraw from "../LabelPlotting/TextMapPlot/PlotDraw"
import TextMapPlotEdit from "../LabelPlotting/TextMapPlot/PlotEdit"
import TextMapPlotLayer from "../LabelPlotting/PlotLayer/TextMapPlot"
// GeoPlot

import GeoPlotDraw from "../LabelPlotting/GeoPlot/PlotDraw"
import GeoPlotEdit from "../LabelPlotting/GeoPlot/PlotEdit"
import GeoPlotLayer from "../LabelPlotting/PlotLayer/GeoPlot"


xt3d.LabelPlotting = {
    EntityDraw,
    EntityEdit,
    LedText,
    ShulieText,
    HtmlPlot: {
        PlotEdit: HtmlPlotEdit,
        PlotLayer: HtmlPlotLayer
    },

    HedronPlot: {
        PlotDraw: HedronPlotDraw,
        PlotEdit: HedronPlotEdit,
        PlotLayer: HedronPlotLayer
    },
    MilitaryPlot: {
        PlotDraw: MilitaryPlotDraw,
        PlotEdit: MilitaryPlotEdit,
        PlotLayer: MilitaryPlotLayer
    },
    TextMapPlot: {
        PlotDraw: TextMapPlotDraw,
        PlotEdit: TextMapPlotEdit,
        PlotLayer: TextMapPlotLayer
    },
    GeoPlot: {
        PlotDraw: GeoPlotDraw,
        PlotEdit: GeoPlotEdit,
        PlotLayer: GeoPlotLayer
    },
    getPlotCode,
    cartesian3ToCoordinates
};