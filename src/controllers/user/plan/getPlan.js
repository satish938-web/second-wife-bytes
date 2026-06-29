const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const Plan = require("../../../models/planModel");

const getPlan = async (req, res, next) => {
  try {

    let { id } = req.params;
    if (!id) throw new ApiError('id is required', 400);
    if (!isValidObjectId(id)) throw new ApiError('invalid id format', 400);

    let plan = await Plan.findById(id).lean();
    if (!plan) throw new ApiError('plan does not exist', 404);
    if (plan.is_deleted === true) throw new ApiError('plan does not exist', 400);

    res.status(200).json({ status: true, message: 'plan detail', data: plan });
  } catch (error) {
    next(error)
  }
}

module.exports = getPlan;