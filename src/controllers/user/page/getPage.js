const Page = require("../../../models/pageModel");

const getPage = async (req, res, next) => {
    try {
        const slug = req.params.slug;

        let page = await Page.findOne({ slug })
            .lean()
            .populate('content_id', 'title content meta_title meta_description language_id')
            .select('slug content_type cover_image status is_deleted created_at');

        if (!page) return res.status(404).json({ status: false, message: 'Page not found' });

        res.status(200).json({
            status: true,
            message: 'Page data',
            data: page,
        });
    } catch (error) {
        next(error);
    }
};

module.exports = getPage;
