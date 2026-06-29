const MenuItem = require("../../../models/menuItem");
const Category = require("../../../models/categoryItem");

exports.updateItem = async (req, res) => {
  try {
    const { category } = req.body;

    let item = await MenuItem.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found"
      });
    }

    // 🔥 Agar category change ho rahi hai
    if (category && category.toString() !== item.category.toString()) {

      // old category se remove
      await Category.findByIdAndUpdate(
        item.category,
        { $pull: { items: item._id } }
      );

      // new category me add
      await Category.findByIdAndUpdate(
        category,
        { $push: { items: item._id } }
      );
    }

    // ✅ Update item
    item = await MenuItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate("category");

    res.status(200).json({
      success: true,
      message: "Item updated successfully",
      data: item
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};