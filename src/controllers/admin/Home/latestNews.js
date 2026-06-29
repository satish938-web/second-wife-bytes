
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const { fileUploader } = require("../../../fileupload/file/controllers/file.controller");
const NewsItem = require("../../../models/newsItem");
const SystemSetting = require("../../../models/systemSettingModel");

const latestNews = async (req, res, next) => {
  try {
    const { title, description } = req.body;

    if (!title || typeof title !== "string" || title.trim().length === 0) {
      throw new ApiError("Title is required", 400);
    }

    if (
      !description ||
      typeof description !== "string" ||
      description.trim().length === 0
    ) {
      throw new ApiError("Description is required", 400);
    }

    let image = null;

    if (req.files && req.files.length > 0) {
      const fileRes = await fileUploader(req); // ✅ correct
      image = fileRes.data[0];
    }

    // Get social links from system settings
    const systemSetting = await SystemSetting.findOne();
    let social_links = {};
    
    if (systemSetting) {
      social_links = {
        facebook: systemSetting.facebookurl || '',
        instagram: systemSetting.instagramurl || '',
        twitter: systemSetting.twitterurl || '',
      };
    }

    const news = await NewsItem.create({
      title,
      description,
      image,
      social_links,
    });

    res.status(201).json({
      success: true,
      message: "News created successfully",
      data: news,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { latestNews };