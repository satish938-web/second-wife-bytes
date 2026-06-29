const MenuItem = require("../../../models/menuItem");

const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");

exports.deleteItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) throw new ApiError("Invalid ID format", 400);

    // let category = await MenuItem.findByIdAndDelete(id);
    // if (!category) throw new ApiError('Item does not exist', 404);

    let item = await MenuItem.findById(id);
    if (!item) throw new ApiError("item does not exist", 404);
    if (item.is_deleted === true)
      throw new ApiError("item does not exist", 400);
    item.is_deleted = true;
    await item.save();

    res.status(200).json({ status: true, message: "Item deleted" });
  } catch (error) {
    next(error);
  }
};
