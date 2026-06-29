const HasPermission = require("../models/hasPermissionModel");

const hasPermission = async (user, name) => {
	try {
		if (user.user_type === 'admin') return true;
		return await HasPermission.findOne({ user_id: user._id, name })
	} catch (error) {
		console.log(error)
	}
}

module.exports = hasPermission;