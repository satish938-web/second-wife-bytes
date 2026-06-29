const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const Enquiry = require("../../../models/enquiryModel");

let statusEnum = ['pending', 'rejected', 'contacted'];

const updateEnquiry = async (req, res, next) => {
		try {
			let { id, status, } = req.body;

			if (!id) throw new ApiError('id is required', 400);
			if (!isValidObjectId(id)) throw new ApiError('invalid id format', 400);
			let enquiry = await Enquiry.findById(id);
			if (!enquiry) throw new ApiError('enquiry does not exist', 404);

			if (status) {
				if (!statusEnum.includes(status)) throw new ApiError('provide valid status field', 400);
				enquiry.status = status;
			}

			await enquiry.save();
			res.status(200).json({ status: true, message: 'enquiry updated', data: enquiry });
		} catch (error) {
			next(error)
		}
}

module.exports = updateEnquiry;