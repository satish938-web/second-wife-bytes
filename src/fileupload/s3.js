const aws = require("aws-sdk");
const multer = require("multer");
const multerS3 = require("multer-s3"); // npm install multer - s3@2.10.0

class S3Bucket {
    constructor() {
        this.s3 = new aws.S3({
            endpoint: process.env.MINIO_ENDPOINT,
            accessKeyId: process.env.S3_ACCESS_KEY,
            secretAccessKey: process.env.S3_SECRET_KEY,
            s3ForcePathStyle: true,
            signatureVersion: 'v4',
        });
    }

    uploadDoc(defaultFolder) {
        return multer({
            storage: multerS3({
                s3: this.s3,
                bucket: process.env.S3_BUCKET_NAME,
                contentType: multerS3.AUTO_CONTENT_TYPE,
                key: function (req, file, cb) {
                    // Try to get a dynamic folder name from the request body (requires text fields to precede the file field in FormData)
                    let dynamicFolder = req.body.name || req.body.title;
                    if (dynamicFolder) {
                        dynamicFolder = dynamicFolder.toString().replace(/[^a-zA-Z0-9]/g, "_").toLowerCase();
                    }
                    
                    const folder = dynamicFolder || req.params.folder || defaultFolder || "default";
                    const ext = file.originalname.split(".").pop();
                    cb(null, `secondwife/${folder}/${Date.now()}.${ext}`);
                }
            }),
        });
    }

    // ✅ DELETE FILE FUNCTION (MinIO / S3)
    async deleteFile(key) {
        try {
            return new Promise((resolve, reject) => {
                const params = {
                    Bucket: process.env.S3_BUCKET_NAME,
                    Key: key, // e.g. "profile/hospId/12345.jpg"
                };

                this.s3.deleteObject(params, (err, data) => {
                    if (err) {
                        console.error("File delete error:", err.message);
                        return resolve({ success: false, error: err.message });
                    }
                    // FileController.delete(key);
                    return resolve({ success: true, message: "File deleted", data });
                });
            });
        } catch (error) {
            return { success: false, error: error.message };
        }
    }
}

module.exports = new S3Bucket();
