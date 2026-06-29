const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const User = require("../../../models/userModel");
const bcrypt = require('bcrypt');

const changePassword = async (req, res, next) => {

	try {
		let { email, old_password, password, } = req.body;
		if (!email) throw new ApiError('email is required', 400);
		if (!old_password) throw new ApiError('old password is required', 400);
		if (!password) throw new ApiError('password is required', 400);

		let user = await User.findOne({ email })
		if (!user) throw new ApiError('user does not exist', 400);

		const passMatched = await bcrypt.compare(old_password, user.password);
		if (!passMatched) throw new ApiError("old password is incorrect", 404);

		user.password = password;
		await user.save();

		res.status(200).json({ status: true, message: 'password updated successfully' });

	} catch (error) {
		next(error);
	}
}

module.exports = changePassword;