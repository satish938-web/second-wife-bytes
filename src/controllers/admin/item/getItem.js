const MenuItem = require("../../../models/menuItem");

exports.getItem = async (req, res, next) => {
  try {
    const id = req.params.id;

    let item = await MenuItem.findById(id)
      .lean()
      .populate("categoryId","name slug status"); // sirf required fields


    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    if (item.categoryId) {
      item = {
        ...item,
        category_name: item.categoryId.name,
        category_slug: item.categoryId.slug,
        category_status: item.categoryId.status,
        category: undefined, // remove nested object
      };
    }

    res.status(200).json({
      success: true,
      message: "Item data",
      data: item,
    });

  } catch (error) {
    next(error);
  }
};