const getProfileDetails = async (req, res, next) => {
	try {
	const rootUser = req.user;

		const userData = {
			_id: rootUser._id,
			name: rootUser.name,
			email: rootUser.email,
			phone_number: rootUser.phone_number,
			profile_image: rootUser.profile_image,
			Role:rootUser.user_type,
			Status:rootUser.status

		}

		res.status(200).json({ status: true, message: 'admin profile details', data: userData })
	} catch (error) {
		next(error);
	}
}

module.exports = getProfileDetails;