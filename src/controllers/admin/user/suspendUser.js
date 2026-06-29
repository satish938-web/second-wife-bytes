const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const User = require("../../../models/userModel");
const sendEmail = require("../../../utils/sendEmail");

const suspendUser = async (req, res, next) => {
	try {

		let { id } = req.params;
		if (!id) throw new ApiError('id is required', 400);

		let user = await User.findById(id);
		if (!isValidObjectId(id)) throw new ApiError('invalid id format', 400);
		if (!user) throw new ApiError('user does not exist', 404);

		user.is_suspended = true;
		await user.save();

		let to = user.email;
		let subject = 'Braco - Account suspended'
		let text = `New account is suspended`;
		await sendEmail(to, subject, text)

		res.status(200).json({ status: true, message: 'user suspended' });
	} catch (error) {
		next(error);
	}
}

module.exports = suspendUser;