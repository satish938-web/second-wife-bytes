const Campaign = require("../../../models/campaignModel");
const Subscription = require("../../../models/subscriptionModel");
const User = require("../../../models/userModel");

const getDashboardData = async (req, res, next) => {
  try {

    let conditionObj = { is_deleted: false, };
    let pipeline = {};

    pipeline.campaign = [
      { $match: conditionObj },
      {
        $facet: {
          total_campaign: [
            { $match: conditionObj },
            { $count: "count" },
          ],
          active_campaign: [
            { $match: { status: "active" } },
            { $count: "count" },
          ],
          inactive_campaign: [
            { $match: { status: "inactive" } },
            { $count: "count" },
          ],
          upcoming_campaign: [
            { $match: { registration_start_date: { $gte: new Date() } } },
            { $count: "count" },
          ],
          completed_campaign: [
            { $match: { registration_end_date: { $gte: new Date() } } },
            { $count: "count" },
          ],
        },
      },
    ];

    pipeline.user = [
      { $match: conditionObj },
      {
        $facet: {
          total_user: [
            { $match: conditionObj },
            { $count: "count" },
          ],
          active_user: [
            { $match: { status: "active" } },
            { $count: "count" },
          ],
          inactive_user: [
            { $match: { status: "inactive" } },
            { $count: "count" },
          ],
        },
      },
    ];

    pipeline.user_monthly_data = [
      { $match: { is_deleted: false } },
      {
        $group: {
          _id: {
            month: { $month: "$created_at" },
            year: { $year: "$created_at" }
          },
          count: { $sum: 1 }
        }
      },
      {
        $match: { "_id.year": new Date().getFullYear() }
      },
      {
        $project: {
          _id: 0,
          monthNumber: "$_id.month",
          month: {
            $arrayElemAt: [
              [null, "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
              "$_id.month"
            ]
          },
          count: 1
        }
      },
      {
        $facet: {
          actualData: [{ $match: {} }],
          months: [
            {
              $project: {
                monthNumber: { $range: [1, 13] },
                count: { $literal: 0 }
              }
            },
            { $unwind: "$monthNumber" },
            {
              $project: {
                month: {
                  $arrayElemAt: [
                    [null, "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
                    "$monthNumber"
                  ]
                },
                monthNumber: 1,
                count: 1
              }
            }
          ]
        }
      },
      {
        $project: {
          mergedData: {
            $concatArrays: ["$actualData", "$months"]
          }
        }
      },
      { $unwind: "$mergedData" },
      {
        $group: {
          _id: "$mergedData.monthNumber",
          month: { $first: "$mergedData.month" },
          count: { $max: "$mergedData.count" }
        }
      },
      {
        $addFields: { month_count: "$_id" }
      },
      {
        $project: {
          _id: 0,
          month_count: 1,
          month: 1,
          count: 1,
        }
      },
      { $sort: { month_count: 1 } }
    ]
    pipeline.subscription_monthly_data = [
      { $match: {} },
      {
        $group: {
          _id: {
            month: { $month: "$created_at" },
            year: { $year: "$created_at" }
          },
          count: { $sum: 1 }
        }
      },
      {
        $match: { "_id.year": new Date().getFullYear() }
      },
      {
        $project: {
          _id: 0,
          monthNumber: "$_id.month",
          month: {
            $arrayElemAt: [
              [null, "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
              "$_id.month"
            ]
          },
          count: 1
        }
      },
      {
        $facet: {
          actualData: [{ $match: {} }],
          months: [
            {
              $project: {
                monthNumber: { $range: [1, 13] },
                count: { $literal: 0 }
              }
            },
            { $unwind: "$monthNumber" },
            {
              $project: {
                month: {
                  $arrayElemAt: [
                    [null, "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
                    "$monthNumber"
                  ]
                },
                monthNumber: 1,
                count: 1
              }
            }
          ]
        }
      },
      {
        $project: {
          mergedData: {
            $concatArrays: ["$actualData", "$months"]
          }
        }
      },
      { $unwind: "$mergedData" },
      {
        $group: {
          _id: "$mergedData.monthNumber",
          month: { $first: "$mergedData.month" },
          count: { $max: "$mergedData.count" }
        }
      },
      {
        $addFields: { month_count: "$_id" }
      },
      {
        $project: {
          _id: 0,
          month_count: 1,
          month: 1,
          count: 1,
        }
      },
      { $sort: { month_count: 1 } }
    ]

    // // pipeline.weekly_data = [
    // //   {
    // //     $match: {
    // //       created_at: {
    // //         $gte: new Date(
    // //           new Date().setDate(
    // //             new Date().getDate() - 7
    // //           )
    // //         ),
    // //         $lt: new Date()
    // //       }
    // //     }
    // //   },
    // //   {
    // //     $group: {
    // //       _id: {
    // //         $dateToString: {
    // //           format: "%d",
    // //           date: "$created_at"
    // //         }
    // //       },
    // //       count: { $sum: 1 }
    // //     }
    // //   },
    // //   {
    // //     $addFields: { date: "$_id" }
    // //   },
    // //   {
    // //     $project: {
    // //       _id: 0,
    // //       date: 1,
    // //       count: 1,
    // //     }
    // //   },
    // //   { $sort: { date: 1 } }
    // // ]

    let campaignData = await Campaign.aggregate(pipeline.campaign)
    let { total_campaign = [], active_campaign = [], inactive_campaign = [], upcoming_campaign = [], completed_campaign = [] } = campaignData[0]

    let userData = await User.aggregate(pipeline.user)
    let { total_user = [], active_user = [], inactive_user = [], user_monthly_data } = userData[0]

    let userMonthlyData = await User.aggregate(pipeline.user_monthly_data)
    let subscriptionData = await Subscription.aggregate(pipeline.subscription_monthly_data)

    let resData = {
      total_campaign: total_campaign?.[0]?.count || 0,
      active_campaign: active_campaign?.[0]?.count || 0,
      inactive_campaign: inactive_campaign?.[0]?.count || 0,
      upcoming_campaign: upcoming_campaign?.[0]?.count || 0,
      completed_campaign: completed_campaign?.[0]?.count || 0,

      total_user: total_user?.[0]?.count || 0,
      active_user: active_user?.[0]?.count || 0,
      inactive_user: inactive_user?.[0]?.count || 0,
      user_monthly_data: userMonthlyData,
      subscription_monthly_data: subscriptionData,
    }

    res.status(200).json({
      status: true,
      message: 'admin dashboard details',
      data: resData,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = getDashboardData;