const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const Category = require("../../../models/categoryItem");

exports.createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) throw new ApiError("Category name is required", 404);
    const category = await Category.create({ name });

    res.status(201).json({
      success: true,
      message: "Category created",
      data: category,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



