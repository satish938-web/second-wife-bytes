const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const Category = require("../../../models/categoryItem");

exports.updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) throw new ApiError("invalid id format", 400);
    const { name } = req.body;
    if (!name) throw new ApiError("category name is required", 404);
    if (!id) throw new ApiError("category id is required", 404);
    const updateCategory = await Category.findByIdAndUpdate(id, { name });
    res.status(200).json({
      success: true,
      message: "Item updated successfully",
      data: updateCategory,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
