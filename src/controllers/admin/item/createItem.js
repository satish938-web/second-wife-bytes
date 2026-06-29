const MenuItem = require("../../../models/menuItem");
const Category = require("../../../models/categoryItem");
const FileController = require("../../../fileupload/file/controllers/file.controller");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");

exports.createItem = async (req, res) => {
  try {
    const { name, price, description, categoryId } = req.body;

    if (!name || typeof name !== "string" || name.trim().length === 0) {
      throw new ApiError("Item name is required", 400);
    }

    if (
      price === undefined ||
      typeof price !== "number" ||
      isNaN(price) ||
      price <= 0
    ) {
      throw new ApiError("Item price must be a valid positive number", 400);
    }

    if (
      !categoryId ||
      typeof categoryId !== "string" ||
      categoryId.trim().length === 0
    ) {
      throw new ApiError("Category is required", 400);
    }

    const categoryExists = await Category.findById(categoryId);
    if (!categoryExists) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    let image = null;
    if (req.files && req.files.length > 0) {
      const fileRes = await FileController.fileUploader(req);
      image = fileRes.data[0];
    }

    const item = await MenuItem.create({
      name,
      price,
      description,
      image,
      categoryId,
    });

    res.status(201).json({
      success: true,
      message: "Item created successfully",
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
