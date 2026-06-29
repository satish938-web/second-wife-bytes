const MenuItem = require("../../../models/menuItem");
const { ObjectId } = require("bson");

exports.getAllitem = async (req, res, next) => {
  try {
    let { page, limit, search, categoryId } = req.query;

    page = page ? parseInt(page) : 1;
    limit = limit ? parseInt(limit) : 10;

    let conditionObj = {};

    if (categoryId) {
      conditionObj.categoryId = new ObjectId(categoryId); // 🔥 FIX
    }

    if (search) {
      conditionObj.$or = [
        { name: new RegExp(search, "i") },
        { description: new RegExp(search, "i") },
      ];
    }

    const aggregateData = await MenuItem.aggregate([
      { $match: conditionObj },

      { $sort: { createdAt: -1 } },

      {
        $lookup: {
          from: "categories",
          localField: "categoryId", // 
          foreignField: "_id",
          as: "category",
        },
      },

      { $unwind: { path: "$category", preserveNullAndEmptyArrays: true } },

      {
        $facet: {
          data: [
            { $skip: (page * limit) - limit },
            { $limit: limit },
          ],
          total_data: [{ $count: "total_data" }],
        },
      },

      {
        $addFields: {
          total_data: { $first: "$total_data.total_data" },
        },
      },

      {
        $project: {
          data: 1,
          meta_data: {
            current_page: { $literal: page },
            data_limit: { $literal: limit },
            total_data: { $ifNull: ["$total_data", 0] },
            total_pages: {
              $ifNull: [
                { $ceil: { $divide: ["$total_data", limit] } },
                0,
              ],
            },
          },
        },
      },
    ]);

    let { data = [], meta_data = {} } = aggregateData[0] || {};

    res.status(200).json({
      success: true,
      message: "All items fetched",
      data,
      meta_data,
    });

  } catch (error) {
    next(error);
  }
};