import "../XT3dBase/index"
import ExportFile from "../SceneDominate/ExportFile"
import MouseDownView from "../SceneDominate/MouseDownView"
import UnderGround from "../SceneDominate/UnderGround"
import CustomBgImage from "../SceneDominate/CustomBgImage"
import WeatherEffect from "../SceneDominate/WeatherEffect"
import "../SceneDominate/SkyBoxOnGround"
import DynamicCloud from "../SceneDominate/DynamicCloud"
import MapLink23d from "../SceneDominate/MapLink23d"
import DivMask from "../SceneDominate/DivMask"
import CesiumEdgeStage from "../SceneDominate/CesiumEdgeStage"
import NightVisionEffect from "../SceneDominate/NightVisionEffect"
import BlackAndWhiteEffect from "../SceneDominate/BlackAndWhiteEffect"
import MosaicEffect from "../SceneDominate/MosaicEffect"
import DepthOfFieldEffect from "../SceneDominate/DepthOfFieldEffect"


xt3d.SceneDominate = {
    ExportFile,
    MouseDownView,
    UnderGround,
    CustomBgImage,
    WeatherEffect,
    DynamicCloud,
    MapLink23d,
    DivMask,
    GroundSkyBox: window.Cesium.GroundSkyBox,
    OutlineEffect: CesiumEdgeStage,
    NightVisionEffect,
    BlackAndWhiteEffect,
    MosaicEffect,
    DepthOfFieldEffect
};