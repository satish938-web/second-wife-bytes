const Campaign = require("../../../models/campaignModel");

const getDashboardData = async (req, res, next) => {
  try {

    let conditionObj = { is_deleted: false, };

    const totalNicheCount = await Campaign.aggregate([
      { $match: conditionObj },
      { $unwind: '$niche_id' },
      { $count: 'totalNicheCount' }
    ]);

    const totalCount = totalNicheCount[0]?.totalNicheCount || 1;

    const niches = await Campaign.aggregate([
      { $match: conditionObj },
      { $unwind: '$niche_id' },
      { $group: { _id: '$niche_id', count: { $sum: 1 } } },
      {
        $lookup: {
          from: "niche",
          localField: "_id",
          foreignField: "_id",
          as: "nicheDetails"
        }
      },
      { $unwind: '$nicheDetails' },
      {
        $project: {
          _id: 1,
          count: 1,
          percentage: { $multiply: [{ $divide: ["$count", totalCount] }, 100] },
          nicheDetails: 1
        }
      },
      { $sort: { percentage: -1 } },
    ]);

    res.status(200).json({
      status: true,
      message: 'dashboard data',
      data: niches,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = getDashboardData;