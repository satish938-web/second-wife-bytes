let express = require("express");
let router = express.Router();

const { auth } = require("../../../../libs/middleware/jwt.middleware");
const FileController = require("../../file/controllers/file.controller");
const { wrapAsync } = require("../../../../libs/helpers/wrapAsync");
const S3Bucket = require("../../../../libs/util/s3");

router.post("/:folder", auth,
    S3Bucket.uploadDoc().array("file", 10),
    wrapAsync(FileController.fileUploader));


module.exports = router;
