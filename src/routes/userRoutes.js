const express = require('express');
const userRoutes = require('express').Router();
const userAuth = require('../middleware/userAuth');

const signupUser = require('../controllers/user/auth/signupUser');
const loginUser = require('../controllers/user/auth/loginUser');
const googleLogin = require('../controllers/user/auth/googleLogin');
const getProfileDetails = require('../controllers/user/getProfileDetails');
const updateProfile = require('../controllers/user/updateProfile');
// const deleteUser = require('../controllers/user/deleteUser');

const getHomePageData = require('../controllers/user/homepage/getHomePageData');
const getSystemSetting = require('../controllers/user/system_setting/getSystemSetting');
const { getAllCategory } = require('../controllers/admin/category/getAllCategory');
const { getAllitem } = require('../controllers/admin/item/getAllitem');
// const getAllPages = require('../controllers/user/page/getAllPages');
// const getPage = require('../controllers/user/page/getPage');
// const getAllNiches = require('../controllers/user/niche/getAllNiches');
// const getAllCampaignTypes = require('../controllers/user/campaign_type/getAllCampaignTypes');
// const getAllCampaigns = require('../controllers/user/campaign/getAllCampaigns');
// const getCampaign = require('../controllers/user/campaign/getCampaign');
// const createPitch = require('../controllers/user/pitch/createPitch');
// const getAllPitches = require('../controllers/user/pitch/getAllPitches');
// const changePassword = require('../controllers/user/auth/changePassword');
const verifyOtp = require('../controllers/user/auth/verifyOtp');
const forgotpassword = require('../controllers/user/auth/forgotepassword');
const resetPassword = require('../controllers/user/auth/ResetPassword');
const resendOtp = require('../controllers/user/auth/resendOtp');
const isOtpMatch = require('../controllers/user/auth/isOtpMatch');
// const updatePreference = require('../controllers/user/updatePreference');
// const getPreference = require('../controllers/user/preference/getPreference');
// const getAllCampaignSlug = require('../controllers/user/campaign/getAllCampaignSlug');
// const verifyCampaignLink = require('../controllers/user/campaign/verifyCampaignLink');
// const createSubscription = require('../controllers/user/subscription/createSubscription');
// const webhook = require('../controllers/user/subscription/webhook');
// const cancelSubscription = require('../controllers/user/subscription/cancelSubscription');
// const getSessionId = require('../controllers/user/subscription/getSessionId');
// const getAllPlans = require('../controllers/user/plan/getAllPlans');
// const getPlan = require('../controllers/admin/plan/getPlan');
const createEnquiry = require('../controllers/user/enquiry/createEnquiry');
const createEnquiryWebapphealing = require('../controllers/user/enquiry/createEnquiryWebapphealing');
// const getDashboardData = require('../controllers/user/dashboard/getDashboardData');
// const getAllNotifications = require('../controllers/user/notification/getAllNotifications');



// auth
userRoutes.route('/').post(signupUser).patch(userAuth, updateProfile)
userRoutes.post('/login', loginUser);
userRoutes.post("/verify-otp", verifyOtp);
userRoutes.post("/forgot-password", forgotpassword);
userRoutes.post("/verify-forgot-otp", isOtpMatch);
userRoutes.post("/reset-password", resetPassword);
userRoutes.post("/resend-otp", resendOtp);
// userRoutes.post('/login/google', googleLogin);
// userRoutes.post('/change_password', changePassword);

userRoutes.get('/profile-details', userAuth, getProfileDetails);
userRoutes.patch('/update-profile', userAuth, updateProfile)
// userRoutes.route('/profile/:id').get(getUser).delete(deleteUser);
// userRoutes.route('/preference').patch(userAuth, updatePreference).get(userAuth, getPreference)

// dashboard
// userRoutes.get('/dashboard', userAuth, getDashboardData);
// userRoutes.get('/notification', userAuth, getAllNotifications);

// listings apis
// userRoutes.route('/niche').get(userAuth, getAllNiches)
// userRoutes.route('/campaign_type').get(userAuth, getAllCampaignTypes)

// campaign & pitch
// userRoutes.route('/campaign').get(getAllCampaignSlug).post(userAuth, getAllCampaigns)
// userRoutes.route('/campaign/campaign_link').post(verifyCampaignLink)
// userRoutes.route('/campaign/:id').get(userAuth, getCampaign)
// userRoutes.route('/pitch').post(userAuth, createPitch).get(userAuth, getAllPitches)

// plan
// userRoutes.route('/plan').get(getAllPlans)
// userRoutes.route('/plan/:id').get(getPlan)

// subscription
// userRoutes.route('/subscription').post(userAuth, createSubscription).delete(userAuth, cancelSubscription)
// userRoutes.route('/subscription/webhook').post(express.raw({ type: 'application/json' }), webhook)
// userRoutes.route('/checkout_session').post(getSessionId)

// enquiry
// userRoutes.route('/enquiry').post(createEnquiry)


// app setting
// userRoutes.route('/page').get(getAllPages)
// userRoutes.route('/page/:slug').get(getPage)

userRoutes.route('/homepage').get(getHomePageData);
userRoutes.route('/system_setting').get(getSystemSetting)
userRoutes.route('/category').get(getAllCategory);
userRoutes.route('/item').get(getAllitem);



// for webapphealing.tech query
userRoutes.route('/webapphealing/enquiry').post(createEnquiryWebapphealing)



module.exports = userRoutes;