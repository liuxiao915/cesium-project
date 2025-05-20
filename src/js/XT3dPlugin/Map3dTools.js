import "../XT3dBase/index"
import EntityDraw from "../Map3dTools/EntityDraw"
import EntityEdit from '../Map3dTools/EntityEdit'
import PositionPick from "../Map3dTools/PositionPick"
import Height from "../Map3dTools/MeasureTools/Height"
import Distance from "../Map3dTools/MeasureTools/Distance"
import Area from "../Map3dTools/MeasureTools/Area"

xt3d.Map3dTools = {
    EntityDraw,
    EntityEdit,
    PositionPick,
    Measure: {
        Area,
        Distance,
        Height
    }
};