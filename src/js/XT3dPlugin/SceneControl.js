import "../XT3dBase/index"
import ImageLayerSplit from "../SceneControl/ImageLayerSplit"
import Navigation from "../SceneControl/Navigation"
import OverviewMap from "../SceneControl/OverviewMap"
import PositionInfoStatusBar from "../SceneControl/PositionInfoStatusBar"
import SceneTooltip from "../SceneControl/SceneTooltip"
import ViewerLink from "../SceneControl/ViewerLink"
import LoadingMask from "../SceneControl/LoadingMask"


xt3d.SceneControl = {
    Navigation,
    OverviewMap, //打包后需要将d删除掉
    PositionInfoStatusBar,
    SceneTooltip,
    ViewerLink,
    ImageLayerSplit,
    LoadingMask
};