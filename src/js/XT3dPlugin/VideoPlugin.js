import "../XT3dBase/index"
import CommonVideoWindow from "../VideoPlugin/CommonVideoWindow"
import HlsVideoWindow from "../VideoPlugin/HlsVideoWindow"
import RtmpVideoWindow from "../VideoPlugin/RtmpVideoWindow"
import VideoShed3d from "../VideoPlugin/VideoFusion/VideoShed3d"
import VideoWallPlotLayer from "../VideoPlugin/VideoWallPlot/PlotLayer"
import VideoWallPlotEdit from "../VideoPlugin/VideoWallPlot/PlotEdit"
import VideoWallPlotDraw from "../VideoPlugin/VideoWallPlot/PlotDraw"

import HlsVideoFusion from '../VideoPlugin/HlsVideoFusion/VideoShed3d'
import VideoPlane from '../VideoPlugin/VideoPlane'


xt3d.VideoPlugin = {
    CommonVideoWindow,
    HlsVideoWindow,
    RtmpVideoWindow,
    VideoShed3d,
    HlsVideoFusion,

    VideoWallPlotLayer,
    VideoWallPlotEdit,
    VideoWallPlotDraw,

    VideoPlane
};