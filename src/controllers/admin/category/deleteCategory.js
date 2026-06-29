const Category = require("../../../models/categoryItem");

const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");

exports.deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) throw new ApiError("id is required", 400);
    if (!isValidObjectId(id)) throw new ApiError("Invalid ID format", 400);

    // let category = await Category.findByIdAndDelete(id);
    // if (!category) throw new ApiError('category does not exist', 404);

    let category = await Category.findById(id);
    if (!category) throw new ApiError("category does not exist", 404);
    if (category.is_deleted === true)
      throw new ApiError("category does not exist", 400);
    category.is_deleted = true;
    await category.save();

    res.status(200).json({ status: true, message: "category deleted" });
  } catch (error) {
    next(error);
  }
};
