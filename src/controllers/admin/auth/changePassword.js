const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const bcrypt = require('bcrypt');

const changePassword = async (req, res, next) => {
	// console.log('changePassword', req.body);

	try {
		let { old_password, password, } = req.body;
		if (!old_password) throw new ApiError('old password is required', 400);
		if (!password) throw new ApiError('password is required', 400);

		let admin = req.user;

		const passMatched = await bcrypt.compare(old_password, admin.password);
		if (!passMatched) throw new ApiError("old password is incorrect", 404);

		admin.password = password;
		await admin.save();

		res.status(200).json({ status: true, message: 'password updated successfully' });

	} catch (error) {
		next(error);
	}
}

module.exports = changePassword;