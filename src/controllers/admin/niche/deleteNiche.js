const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const Niche = require("../../../models/nicheModel");

const deleteNiche = async (req, res, next) => {
	try {

		let { id } = req.params;
		if (!id) throw new ApiError('id is required', 400);
		if (!isValidObjectId(id)) throw new ApiError('invalid id format', 400);

		let niche = await Niche.findById(id);
		if (!niche) throw new ApiError('niche does not exist', 404);
		if (niche.is_deleted === true) throw new ApiError('niche does not exist', 400);

		niche.is_deleted = true
		await niche.save()
		res.status(200).json({ status: true, message: 'niche deleted successfully' });
	} catch (error) {
		next(error);
	}
}

module.exports = deleteNiche;