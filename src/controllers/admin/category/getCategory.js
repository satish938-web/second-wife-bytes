const { isValidObjectId } = require("mongoose");
const Category = require("../../../models/categoryItem");
const MenuItem = require("../../../models/menuItem");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");

exports.getCategory = async (req, res, next) => {
  try {
    const id = req.params.id;
    if (!id) throw new ApiError("category id is required", 400);
    if (!isValidObjectId(id)) throw new ApiError("invalid id format", 400);
    let category = await Category.findById(id)
      .lean()
      .select("name slug status is_deleted createdAt");

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    const items = await MenuItem.find({ categoryId: id })
      .select("name price description")
      .lean();

    category = {
      ...category,
      items,
      totalItems: items.length,
    };

    res.status(200).json({
      success: true,
      message: "Category data",
      data: category,
    });
  } catch (error) {
    next(error);
  }
};
