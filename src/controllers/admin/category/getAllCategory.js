const Category = require("../../../models/categoryItem");

exports.getAllCategory = async (req, res, next) => {
  try {
    let { page, limit, search, is_deleted } = req.query;

    
    page = Math.max(1, parseInt(page) || 1);
    limit = Math.max(1, parseInt(limit) || 10);

    
    let conditionObj = {
      status: "active",
    };

    
    if (is_deleted === "true") {
      conditionObj.is_deleted = true;
    } else if (is_deleted === "false") {
      conditionObj.is_deleted = false;
    } else {
      // default (user side)
      conditionObj.is_deleted = false;
    }

    // 🔥 Search
    if (search && search.trim()) {
      const searchRegex = new RegExp(search.trim(), "i");

      conditionObj.$or = [
        { name: searchRegex },
        { slug: searchRegex },
      ];
    }

    const aggregateData = await Category.aggregate([
      { $match: conditionObj },

      { $sort: { createdAt: -1 } },

      // 🔥 Optimized lookup (only count non-deleted items)
      {
        $lookup: {
          from: "menuitems",
          let: { categoryId: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$categoryId", "$$categoryId"] },
                    { $eq: ["$is_deleted", false] },
                  ],
                },
              },
            },
            { $count: "totalItems" },
          ],
          as: "itemsCount",
        },
      },

      // 🔥 Extract count
      {
        $addFields: {
          totalItems: {
            $ifNull: [{ $first: "$itemsCount.totalItems" }, 0],
          },
        },
      },

      // 🔥 Remove temp field
      {
        $project: {
          itemsCount: 0,
        },
      },

      // 🔹 Pagination
      {
        $facet: {
          data: [
            { $skip: (page - 1) * limit },
            { $limit: limit },
          ],
          total_data: [{ $count: "total_data" }],
        },
      },

      // 🔹 Extract total count
      {
        $addFields: {
          total_data: { $first: "$total_data.total_data" },
        },
      },

      // 🔹 Final response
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

    const { data = [], meta_data = {} } = aggregateData[0] || {};

    res.status(200).json({
      success: true,
      message: "All categories fetched",
      data,
      meta_data,
    });

  } catch (error) {
    next(error);
  }
};