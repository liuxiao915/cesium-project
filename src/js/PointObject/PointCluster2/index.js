export default class PointCluster2 {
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
        var c = document.createElement("canvas");
        //一个数字大概12像素
        const d = (length + "").length * 12 + 50;
        c.width = c.height = d;
        var ctx = c.getContext("2d");
        //绘制大圆
        ctx.beginPath();
        ctx.globalAlpha = 0.5;
        ctx.fillStyle = this.getClusterColor(length); //绘制样式
        ctx.arc(d / 2, d / 2, d / 2 - 5, 0, 2 * Math.PI);
        ctx.fill();

        //绘制小圆
        ctx.beginPath();
        ctx.globalAlpha = 0.8;
        ctx.fillStyle = this.getClusterColor(length); //绘制样式
        ctx.arc(d / 2, d / 2, d / 2 - 10, 0, 2 * Math.PI);
        ctx.fill();

        //绘制文本
        ctx.font = "20px 微软雅黑";
        ctx.globalAlpha = 1;
        ctx.fillStyle = "rgb(255,255,255)";
        let fd = length.toString().length * 12; //文字的长度
        const x = d / 2 - fd / 2;
        ctx.fillText(length, x, d / 2 + 10);
        return c;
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