const { ApiError } = require("../../errorHandler/apiErrorHandler");
const Admin = require("../../models/adminModel");
const S3Bucket = require("../../fileupload/s3");
const FileController = require("../../fileupload/file/controllers/file.controller");

const updateProfile = async (req, res, next) => {
  S3Bucket.uploadDoc().array("file", 1)(req, res, async (err) => {
    try {
      if (err) throw new ApiError(err.message, 400);

      const { name, phone_number } = req.body; // ✅ email hata diya

      const rootUser = req.user;

      if (name) rootUser.name = name;

      if (phone_number) {
        const existing = await Admin.findOne({ _id: { $ne: rootUser._id }, phone_number }).lean();
        if (existing) throw new ApiError("Phone number already exists", 400);
        rootUser.phone_number = phone_number;
      }

      // Image update
      if (req.files && req.files.length > 0) {
        if (rootUser.profile_image) {
          const urlParts = rootUser.profile_image.split('/');
          const keyIndex = urlParts.indexOf('secondwife');
          const key = urlParts.slice(keyIndex).join('/');
          await S3Bucket.deleteFile(key);
        }
        const fileRes = await FileController.fileUploader(req);
        rootUser.profile_image = fileRes.data[0];
      }

      await rootUser.save();

      res.status(201).json({
        status: true,
        message: "Profile updated successfully.",
        data: {
          // name: rootUser.name,
          email: rootUser.email,
          phone_number: rootUser.phone_number,
          profile_image: rootUser.profile_image || null,
        },
      });
    } catch (error) {
      next(error);
    }
  });
};

module.exports = updateProfile;