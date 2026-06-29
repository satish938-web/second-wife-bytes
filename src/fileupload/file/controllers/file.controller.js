const mongoose = require("mongoose");
const { FileModel } = require("../models/file.model");

class FileController {
    constructor() {
        this.fileUploader = this.fileUploader.bind(this);
    }
    async fileUploader(req) {
        const { files } = req;
        if (files.length === 0) throw new Error("Something went wrong");
        let fileArr = [];
        for (let i = 0; i < files.length; i++) {
            files[i].userId = req.user._id;
            fileArr.push(files[i].key);
        }
        this.saveFile(files);
        return {
            msg: "File uploaded successfully",
            data: fileArr,
        };
    }

    async delete(key) {
        try {
            // if (isValid(req.body.perviousFile)) {
            //     let key = req.body.perviousFile.split(`${process.env.S3_BUCKET_NAME}/`)[1];
            //     S3Bucket.deleteFile(key);
            // }
            await FileModel.updateOne({ key }, { isDeleted: true });
            return { success: true, message: "File deleted", };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async saveFile(files) {
        try {
            await FileModel.insertMany(files);
            return { msg: "File uploaded successfully", };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

}

module.exports = new FileController();
