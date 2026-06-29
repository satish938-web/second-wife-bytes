const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const Plan = require("../../../models/planModel");

let statusEnum = ['active', 'inactive'];

const updatePlan = async (req, res, next) => {
	try {

		let { id, name, heading, description, price, trial_period, status } = req.body;

		if (!id) throw new ApiError('id is required', 400);
		if (!isValidObjectId(id)) throw new ApiError('invalid id format', 400);
		let plan = await Plan.findById(id);
		if (!plan) throw new ApiError('plan does not exist', 404);

		if (name) plan.name = name;
		if (heading) plan.heading = heading;
		if (description) plan.description = description;
		if (price) {
			if (isNaN(Number(price))) throw new ApiError('invalid price', 400);
			plan.price = price;
		}
		if (trial_period) {
			if (isNaN(Number(trial_period))) throw new ApiError('invalid trial number', 400);
			plan.trial_period = trial_period;
		}
		if (status) {
			if (!statusEnum.includes(status)) throw new ApiError('provide valid status valid', 400);
			plan.status = status;
		}

		await plan.save();
		res.status(200).json({ status: true, message: 'plan updated', data: plan });
	} catch (error) {
		next(error)
	}
}

module.exports = updatePlan;