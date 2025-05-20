export default {
    pointBuffer(point, radius, options) {
        let pointF = turf.point(point);
        options = options || {
            units: "meters",
            z: 0
        };

        let buffered = turf.buffer(pointF, radius || 100, options);
        let coordinates = buffered.geometry.coordinates;
        let points = coordinates[0];
        let degreesArrayHeights = this.pointsToDegreesArray(points, options.z || 0);
        return Cesium.Cartesian3.fromDegreesArrayHeights(degreesArrayHeights);
    },

    polylineBuffer(points, radius, options) {
        let polylineF = turf.lineString(points);
        options = options || {
            units: "meters",
            z: 0
        };

        let buffered = turf.buffer(polylineF, radius || 100, options);
        let coordinates = buffered.geometry.coordinates;
        points = coordinates[0];
        let degreesArrayHeights = this.pointsToDegreesArray(points, options.z || 0);
        return Cesium.Cartesian3.fromDegreesArrayHeights(degreesArrayHeights);
    },

    polygonBuffer(points, radius, options) {
        return this.polylineBuffer(points, radius, options);
    },

    //格式转换
    pointsToDegreesArray(points, height) {
        let degreesArray = [];
        points.map(item => {
            degreesArray.push(item[0]);
            degreesArray.push(item[1]);
            degreesArray.push(height);
        });
        return degreesArray;
    },

}