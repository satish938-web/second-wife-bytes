const { isValidObjectId } = require("mongoose");
const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const imageUpload = require("../../../utils/imageUplaod");
const deleteImageHandler = require("../../../utils/deleteImageHandler");
const Niche = require("../../../models/nicheModel");

let statusEnum = ['active', 'inactive'];

const updateNiche = async (req, res, next) => {

	imageUpload(req, res, async (error) => {
		try {
			if (error) throw new ApiError(error, 400);

			let { id, name, description, status, priority } = req.body;

			if (!id) throw new ApiError('id is required', 400);
			if (!isValidObjectId(id)) throw new ApiError('invalid id format', 400);
			let niche = await Niche.findById(id);
			if (!niche) throw new ApiError('niche does not exist', 404);

			if (name) niche.name = name;
			if (description) niche.description = description;
			if (priority) {
				if (isNaN(Number(priority))) throw new ApiError('invalid priority', 400);
				niche.priority = priority;
			}
			if (status) {
				if (!statusEnum.includes(status)) throw new ApiError('provide valid status field', 400);
				niche.status = status;
			}

			if (req.files?.image) {
				let oldImage = niche.image;
				niche.image = "image/" + req.files?.image?.[0]?.filename;

				await niche.save();
				deleteImageHandler(oldImage);
				return res.status(200).json({ status: true, message: 'niche updated', data: niche });
			}

			await niche.save();
			res.status(200).json({ status: true, message: 'niche updated', data: niche });
		} catch (error) {
			next(error)
		}
	})
}

module.exports = updateNiche;