const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const Plan = require("../../../models/planModel");
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);


const createPlan = async (req, res, next) => {
	try {
		let { name, heading, description, price, trial_period } = req.body;

		if (!name) throw new ApiError('name is required', 400);
		if (!description) throw new ApiError('description is required', 400);
		if (!price) throw new ApiError('price is required', 400);
		if (isNaN(Number(price))) throw new ApiError('invalid number', 400);
		if (trial_period) {
			if (isNaN(Number(trial_period))) throw new ApiError('invalid trial number', 400);
		}

		let existingRecord = await Plan.findOne({ name });
		if (existingRecord) throw new ApiError('plan already exist', 400);

		const striptProduct = await stripe.products.create({
			name,
			description: heading,
		});

		const striptPrice = await stripe.prices.create({
			product: striptProduct.id,
			unit_amount: price * 100, // default - amount in cents (1000 cents = $10)
			currency: 'usd',
			recurring: { interval: 'month' },
		});

		await Plan.create({ name, heading, description, price, trial_period, stripe_product_id: striptProduct.id, stripe_price_id: striptPrice.id });
		res.status(201).json({ status: true, message: 'plan created' });
	} catch (error) {
		next(error);
	}
}

module.exports = createPlan;