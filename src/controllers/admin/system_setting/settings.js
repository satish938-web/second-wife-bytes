const SystemSetting = require("../../../models/systemSettingModel");
const { ApiError } = require('../../../errorHandler/apiErrorHandler');

exports.getAllGeneralData = async (req, res, next) => {
    const { isAdmin } = req.query;
    try {
        const result = await SystemSetting.find();
        if (result && result.length > 0) {
            return res.status(200).json(result[0]);
        } else {
            return res.status(200).json({ message: "No settings found. Please update settings first.", data: {} });
        }
    } catch (err) {
        next(err)
    }
};

exports.addorUpdateGeneralData = async (req, res, next) => {
    try {
        const { timezone, currency, address, sitetitle, slogan, adminemail, admincontactno, whatsappno, isAdmin, facebookurl, instagramurl, twitterurl, pinteresturl, threadsurl, heroDescription, promoTitle, promoDescription, lunchBuffetTimings, currentDate } = req.body;
        const updateFields = {
            sitetitle,
            slogan,
            adminemail,
            admincontactno,
            whatsappno,
            facebookurl,
            instagramurl,
            twitterurl,
            pinteresturl,
            threadsurl,
            heroDescription,
            promoTitle,
            promoDescription,
            lunchBuffetTimings,
            timezone,
            currency,
            address,
            updatedAt: currentDate
        };
        // Add logo and favicon to the update object if they are present in req.files
        if (req.files && req.files.logo) {
            const logo = req.files.logo[0]
            updateFields.logo = 'image/' + logo.filename;
        }
        if (req.files && req.files.favicon) {
            const favicon = req.files.favicon[0]
            updateFields.favicon = 'image/' + favicon.filename;
        }
        if (req.files && req.files.heroBackground) {
            const heroBackground = req.files.heroBackground[0]
            updateFields.heroBackground = 'image/' + heroBackground.filename;
        }
        if (req.files && req.files.aboutImg) {
            const aboutImg = req.files.aboutImg[0]
            updateFields.aboutImg = 'image/' + aboutImg.filename;
        }
        if (req.files && req.files.popupImg) {
            const popupImg = req.files.popupImg[0]
            updateFields.popupImg = 'image/' + popupImg.filename;
        }

        // Check if document exists
        const isDocumentPresent = await SystemSetting.find();

        // console.log(updateFields)

        if (isDocumentPresent.length === 0) {
            // No document exists, create a new one
            const newData = new SystemSetting(updateFields);
            const result = await newData.save();
            if (result) {
                return res.status(200).json({
                    message: "Settings Updated",
                });
            } else {
                return res.status(404).json({
                    message: "Some database issue",
                });
            }
        } else {
            // Document exists, update the existing one
            const updatedData = await SystemSetting.findOneAndUpdate({}, updateFields, { new: true });
            // console.log(updatedData)
            if (updatedData) {
                return res.status(200).json({
                    message: "Settings Updated",
                });
            } else {
                return res.status(404).json({
                    message: "Data not found in database",
                });
            }
        }

    } catch (err) {
        next(err)
    }
}