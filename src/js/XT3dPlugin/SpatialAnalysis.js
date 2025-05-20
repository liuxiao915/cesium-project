import "../XT3dBase/index"
import LimitHeight from "../SpatialAnalysis/LimitHeight"
import Circle from "../SpatialAnalysis/SightLine/Circle"
import SingleLine from "../SpatialAnalysis/SightLine/SingleLine"
import ViewShedDraw from "../SpatialAnalysis/ViewShed3D/ViewShedDraw"
import ViewShed from "../SpatialAnalysis/ViewShed3D/ViewShed"
import Buffer from "../SpatialAnalysis/Buffer"
import ViewShedExt from "../SpatialAnalysis/ViewShedExt"


xt3d.SpatialAnalysis = {
    LimitHeight,
    SightLine: {
        Circle,
        SingleLine
    },
    ViewShed3D: ViewShedDraw,
    ViewField: ViewShed,
    Buffer,
    ViewShedExt
};