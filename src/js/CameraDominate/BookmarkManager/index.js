export default class {
    constructor(viewer, bookmarkList) {
        this.viewer = viewer;
        this.bookmarkList = bookmarkList || [];
    }

    addBookmark(bookmark) {
        this.bookmarkList.push(bookmark);
    }

    getBookmarkList() {
        return this.bookmarkList;
    }

    getSceneImage(height, width) {
        let canvas = this.viewer.scene.canvas;
        let image = new Image();
        image.src = canvas.toDataURL("image/png");

        return new Promise((resolve, reject) => {
            image.onload = function() {
                canvas = document.createElement("canvas");
                canvas.width = width;
                canvas.height = height;
                canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
                resolve(canvas.toDataURL("image/jpeg"));
            }
        });

    }

    createBookmark(name, height, width) {
        let scene = this.viewer.scene;
        return new Promise((resolve, reject) => {
            this.getSceneImage(height, width).then(res => {
                resolve({
                    id: new Date().getTime(),
                    img: res,
                    name: name,
                    cameraView: {
                        destination: {
                            x: scene.camera.position.x,
                            y: scene.camera.position.y,
                            z: scene.camera.position.z,
                        },
                        orientation: {
                            heading: scene.camera.heading,
                            pitch: scene.camera.pitch,
                            roll: scene.camera.roll
                        }
                    }
                })
            })
        });
    }

    getBookmark(id) {
        for (let i = 0; i < this.bookmarkList.length; i++) {
            if (this.bookmarkList[i].id == id) {
                return this.bookmarkList[i];
            }
        }
    }

    removeBookmark(id) {
        for (let i = 0; i < this.bookmarkList.length; i++) {
            if (this.bookmarkList[i].id == id) {
                this.bookmarkList.splice(i, 1)
                break
            }
        }
    }
}