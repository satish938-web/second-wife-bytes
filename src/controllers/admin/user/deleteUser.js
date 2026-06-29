const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const User = require("../../../models/userModel");

const deleteUser = async (req, res, next) => {
	try {

		let { id } = req.params;

		let user = await User.findById(id);
		if (!isValidObjectId(id)) throw new ApiError('invalid id format', 400);
		if (!user) throw new ApiError('user does not exist', 404);

		user.is_deleted = true;
		await user.save();

		res.status(200).json({ status: true, message: 'user deleted' });
	} catch (error) {
		next(error);
	}
}

module.exports = deleteUser;