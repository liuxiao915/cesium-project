export default class PointCluster4 {
    constructor(viewer, data, options) {
        this.viewer = viewer;
        this.data = data;
        this.options = options;
        this.clusterColors = options.colors;
        this.DataLoadedEvent = new Cesium.Event();
        this.cluserImages = {};
        this.addDatasource();
    }

    addDatasource() {
        new Cesium.GeoJsonDataSource().load(this.data).then(geoJsonDataSource => {
            this.geoJsonDataSource = geoJsonDataSource;
            this.viewer.dataSources.add(geoJsonDataSource);
            this.DataLoadedEvent.raiseEvent(geoJsonDataSource);
            geoJsonDataSource.clustering.enabled = true;
            geoJsonDataSource.clustering.pixelRange = this.options.pixelRange;
            geoJsonDataSource.clustering.minimumClusterSize = this.options.minimumClusterSize;

            this.setClusterEvent(geoJsonDataSource);
            //设置相机的图标
            geoJsonDataSource.entities.values.forEach(entity => {
                entity.billboard.image = this.options.billboardImg
                entity.type = "cluster2";
            });
        })
    }

    setClusterEvent(geoJsonDataSource) {
        this.removeListener = geoJsonDataSource.clustering.clusterEvent.addEventListener(
            (clusteredEntities, cluster) => {
                cluster.billboard.show = true;
                cluster.label.show = false;
                cluster.billboard.id = cluster.label.id;
                cluster.billboard.verticalOrigin = Cesium.VerticalOrigin.BOTTOM;
                cluster.billboard.image = this.getCluserImage(clusteredEntities.length);
            }
        );
    }

    //获取聚合图标
    getCluserImage(length) {
        if (this.cluserImages[length]) {
            return this.cluserImages[length];
        }

        let canvas = document.createElement("canvas");
        let d = canvas.height = canvas.width = (length + "").length * 12 + 50;
        let context2d = canvas.getContext("2d");
        context2d.save();
        let color = this.getClusterColor(length); //绘制样式;
        context2d.fillStyle = color;
        context2d.arc(d / 2, d / 2, d / 4, 0, 2 * Math.PI);
        context2d.fill();
        context2d.closePath();

        let startAngle = 0;
        let angle = 90 * Math.PI / 180;
        let intervalAngle = 30 * Math.PI / 180;
        context2d.lineWidth = 4;
        for (let i = 0; i < 3; i++) {
            context2d.beginPath();
            context2d.arc(d / 2, d / 2, d / 4 + 4, startAngle, startAngle + angle, false);
            context2d.strokeStyle = Cesium.Color.fromCssColorString(color).withAlpha(0.4).toCssColorString();
            context2d.stroke();

            context2d.arc(d / 2, d / 2, d / 4 + 10, startAngle, startAngle + angle, false);
            context2d.strokeStyle = Cesium.Color.fromCssColorString(color).withAlpha(0.2).toCssColorString();
            context2d.stroke();

            startAngle = startAngle + angle + intervalAngle;
            context2d.closePath();
        }

        //绘制文本
        context2d.font = "20px 微软雅黑";
        context2d.globalAlpha = 1;
        context2d.fillStyle = "rgb(255,255,255)";
        let fd = length.toString().length * 12; //文字的长度
        const x = d / 2 - fd / 2;
        context2d.fillText(length, x, d / 2 + 8);

        context2d.restore();
        this.cluserImages[length] = canvas;
        return canvas;
    }

    //获取聚合颜色
    getClusterColor(length) {
        for (let i = 0; i < this.clusterColors.length; i++) {
            const element = this.clusterColors[i];
            if (length >= element.value)
                return element.color;
        }
    }

    remove() {
        this.viewer.dataSources.add(this.geoJsonDataSource);
    }
}