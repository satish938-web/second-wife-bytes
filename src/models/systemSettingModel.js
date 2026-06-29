const mongoose = require('mongoose');

const systemSettingSchema = new mongoose.Schema({
    sitetitle: { type: String, required: true },
    slogan: { type: String, required: true },
    logo: { type: String, required: true },
    favicon: { type: String, required: true },
    adminemail: { type: String, required: true },
    admincontactno: { type: Number, required: true },
    whatsappno: { type: Number, required: true },
    address: { type: String, required: true },
    currency: { type: String, required: true },
    
    // Social Links
    facebookurl: { type: String, required: false },
    instagramurl: { type: String, required: false },
    twitterurl: { type: String, required: false },
    pinteresturl: { type: String, required: false },
    threadsurl: { type: String, required: false },
    
    // Homepage content settings
    heroDescription: { type: String, required: false },
    promoTitle: { type: String, required: false },
    promoDescription: { type: String, required: false },
    lunchBuffetTimings: { type: String, required: false },
    
    // Homepage images
    heroBackground: { type: String, required: false },
    aboutImg: { type: String, required: false },
    popupImg: { type: String, required: false },
}, { timestamps: true });


const SystemSetting = mongoose.model('SystemSetting', systemSettingSchema);
module.exports = SystemSetting;