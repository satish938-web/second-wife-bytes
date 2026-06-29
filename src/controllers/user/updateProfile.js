const { ApiError } = require("../../errorHandler/apiErrorHandler");
const S3Bucket = require("../../fileupload/s3");
const FileController = require("../../fileupload/file/controllers/file.controller");
const User = require("../../models/userModel");

const updateProfile = async (req, res, next) => {
  S3Bucket.uploadDoc().array("file", 1)(req, res, async (err) => {
    try {
      if (err) throw new ApiError(err.message, 400);

      const { name, email } = req.body;

      const rootUser = req.user;

      // ✅ Name update
      if (name) rootUser.name = name.trim();

      // ✅ Email update with duplicate check
      if (email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) throw new ApiError("Invalid email format", 400);

        const existingEmail = await User.findOne({
          _id: { $ne: rootUser._id },
          email: email.toLowerCase(),
        }).lean();
        if (existingEmail) throw new ApiError("Email already exists", 400);

        rootUser.email = email.toLowerCase();
      }

      // ✅ Image update — pehle upload, phir old delete
      if (req.files && req.files.length > 0) {
        const fileRes = await FileController.fileUploader(req);
        if (!fileRes?.data?.[0]) throw new ApiError("File upload failed", 500);

        if (rootUser.profile_image) {
          try {
            const url = new URL(rootUser.profile_image);
            const key = url.pathname.startsWith("/")
              ? url.pathname.slice(1)
              : url.pathname;
            await S3Bucket.deleteFile(key);
          } catch (_) {
            console.warn("Old profile image delete failed:", rootUser.profile_image);
          }
        }

        rootUser.profile_image = fileRes.data[0];
      }

      await rootUser.save();

      res.status(200).json({
        status: true,
        message: "Profile updated successfully.",
        data: {
          name: rootUser.name,
          email: rootUser.email,
          profile_image: rootUser.profile_image || null,
        },
      });
    } catch (error) {
      next(error);
    }
  });
};

module.exports = updateProfile;