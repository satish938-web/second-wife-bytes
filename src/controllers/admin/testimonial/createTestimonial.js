const { ApiError } = require("../../../errorHandler/apiErrorHandler");
const { fileUploader } = require("../../../fileupload/file/controllers/file.controller");
const Testimonial = require("../../../models/testimonialModel");

const createTestimonial = async (req, res, next) => {
    try {
        const { name, text, rating } = req.body;

        if (!name || !text) {
            throw new ApiError("Name and text are required fields to post a testimonial", 400);
        }

        let image = "";
        // If image file is provided in the form-data
        if (req.files && req.files.length > 0) {
            const fileRes = await fileUploader(req);
            image = fileRes.data[0];
        }

        const newTestimonial = new Testimonial({
            name,
            text,
            image,
            rating: rating || 5
        });

        await newTestimonial.save();

        res.status(201).json({
            success: true,
            status: true,
            message: "Testimonial posted successfully",
            data: newTestimonial
        });

    } catch (error) {
        next(error);
    }
};

module.exports = { createTestimonial };
