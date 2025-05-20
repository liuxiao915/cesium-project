export default class {
    constructor(viewer) {
        this.viewer = viewer;
    }

    //导出为图片
    exportImage() {
        let canvas = this.viewer.scene.canvas;
        let image = canvas.toDataURL("image/png").replace("image/png", "image/octet-stream");

        let link = document.createElement("a");
        let blob = this.dataURLtoBlob(image);
        let objurl = URL.createObjectURL(blob);
        link.download = "scene.png";
        link.href = objurl;
        link.click();
    }

    dataURLtoBlob(dataurl) {
        let arr = dataurl.split(','),
            mime = arr[0].match(/:(.*?);/)[1],
            bstr = atob(arr[1]),
            n = bstr.length,
            u8arr = new Uint8Array(n);
        while (n--) {
            u8arr[n] = bstr.charCodeAt(n);
        }
        return new Blob([u8arr], { type: mime });
    }

    //缩略图
    exportSmallImage() {
        let canvas = this.viewer.scene.canvas;
        let image = new Image();
        image.src = canvas.toDataURL("image/png");
        let _this = this;
        image.onload = function() {
            let canvas = _this.imageToCanvas(image);
            let url = canvas.toDataURL("image/jpeg");
            let a = document.createElement('a');
            let event = new MouseEvent('click');
            a.download = "scene.png"; // 指定下载图片的名称
            a.href = url;
            a.dispatchEvent(event); // 触发超链接的点击事件
        }
    }

    imageToCanvas(image) {
        let canvas = document.createElement("canvas");
        canvas.width = image.width / 3; //缩小三倍
        canvas.height = image.height / 3; //缩小三倍
        canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
        return canvas;
    }
}