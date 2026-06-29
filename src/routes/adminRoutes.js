const adminRoutes = require("express").Router();
const adminAuth = require("../middleware/adminAuth");
const { upload } = require("../utils/multer");
const S3Bucket = require("../fileupload/s3");

// auth
const loginAdmin = require("../controllers/admin/auth/loginAdmin");
const signupAdmin = require("../controllers/admin/auth/signupAdmin");
const getProfileDetails = require("../controllers/admin/getProfileDetails");
const updateProfile = require("../controllers/admin/updateProifle");
const getDashboardData = require("../controllers/admin/dashboard/getDashboardData");

// app data
// const createPage = require("../controllers/admin/page/createPage");
// const getAllPages = require("../controllers/admin/page/getAllPages");
// const updatePage = require("../controllers/admin/page/updatePage");
// const deletePage = require("../controllers/admin/page/deletePage");
// const getPage = require("../controllers/admin/page/getpage");
const settingsController = require("../controllers/admin/system_setting/settings");

// Category data
const { createCategory } = require("../controllers/admin/category/createCategory");
const { getAllCategory } = require("../controllers/admin/category/getAllCategory");
const { updateCategory } = require("../controllers/admin/category/updateCategory");
const { deleteCategory } = require("../controllers/admin/category/deleteCategory");
const { getCategory } = require("../controllers/admin/category/getCategory");

//Item data
const { createItem } = require("../controllers/admin/item/createItem");
const { getAllitem } = require("../controllers/admin/item/getAllitem");
const { updateItem } = require("../controllers/admin/item/updateItem");
const { deleteItem } = require("../controllers/admin/item/deleteItem");
const { getItem } = require("../controllers/admin/item/getItem");
const { createNews, latestNews } = require("../controllers/admin/Home/latestNews");
const { createTestimonial } = require("../controllers/admin/testimonial/createTestimonial");

// niche
// const createNiche = require('../controllers/admin/niche/createNiche');
// const getAllNiches = require('../controllers/admin/niche/getAllNiches');
// const updateNiche = require('../controllers/admin/niche/updateNiche');
// const deleteNiche = require('../controllers/admin/niche/deleteNiche');

// campaign type
// const getAllCampaignTypes = require('../controllers/admin/campaign_type/getAllCampaignTypes');
// const createCampaignType = require('../controllers/admin/campaign_type/createCampaignType');
// const updateCampaignType = require('../controllers/admin/campaign_type/updateCampaignType');
// const deleteCampaignType = require('../controllers/admin/campaign_type/deleteCampaignType');

// user
// const getAllUsers = require('../controllers/admin/user/getAllUsers');
// const deleteUser = require('../controllers/admin/user/deleteUser');
// const createUser = require('../controllers/admin/user/createUser');
// const updateUser = require('../controllers/admin/user/updateUser');
// const getUser = require('../controllers/admin/user/getUser');

// campaign
// const createCampaign = require('../controllers/admin/campaign/createCampaign');
// const getAllCampaigns = require('../controllers/admin/campaign/getAllCampaigns');
// const deleteCampaign = require('../controllers/admin/campaign/deleteCampaign');
// const updateCampaign = require('../controllers/admin/campaign/updateCampaign');
// const getCampaign = require('../controllers/admin/campaign/getCampaign');
// const generateCampaignLink = require('../controllers/admin/campaign/generateCampaignLink');

// pitch
// const getAllPitches = require('../controllers/admin/pitch/getAllPitches');
// const updatePitch = require('../controllers/admin/pitch/updatePitch');
// const getAllPlans = require('../controllers/admin/plan/getAllPlans');
// const updatePlan = require('../controllers/admin/plan/updatePlan');
// const createPlan = require('../controllers/admin/plan/createPlan');
// const deletePlan = require('../controllers/admin/plan/deletePlan');
// const getPlan = require('../controllers/admin/plan/getPlan');
// const getAllEnquiries = require('../controllers/admin/enquiry/getAllEnquiries');
// const updateEnquiry = require('../controllers/admin/enquiry/updateEnquiry');
// const suspendUser = require('../controllers/admin/user/suspendUser');

// plan

// auth
// adminRoutes.route("/").post(signupAdmin).patch(adminAuth, updateProfile);
adminRoutes.post("/login", loginAdmin);
adminRoutes.get("/profile-details", adminAuth, getProfileDetails);
adminRoutes.patch("/profile-updated",adminAuth,updateProfile)

// adminRoutes.get('/dashboard', adminAuth, getDashboardData);

// niche
// adminRoutes.route('/niche').post(adminAuth, createNiche).get(adminAuth, getAllNiches).patch(adminAuth, updateNiche)
// adminRoutes.route('/niche/:id').delete(adminAuth, deleteNiche);

// campaign type
// adminRoutes.route('/campaign_type').post(adminAuth, createCampaignType).get(adminAuth, getAllCampaignTypes).patch(adminAuth, updateCampaignType)
// adminRoutes.route('/campaign_type/:id').delete(adminAuth, deleteCampaignType);

// user
// adminRoutes.route('/user').post(adminAuth, createUser).get(adminAuth, getAllUsers).patch(adminAuth, updateUser)
// adminRoutes.route('/user/suspend/:id').patch(adminAuth, suspendUser)
// adminRoutes.route('/user/:id').get(adminAuth, getUser).delete(adminAuth, deleteUser);

// campaign
// adminRoutes.route('/campaign').post(adminAuth, createCampaign).get(adminAuth, getAllCampaigns).patch(adminAuth, updateCampaign)
// adminRoutes.route('/campaign/campaign_link').get(adminAuth, generateCampaignLink)
// adminRoutes.route('/campaign/:id').get(adminAuth, getCampaign).delete(adminAuth, deleteCampaign);

// pitch
// adminRoutes.route('/pitch').get(adminAuth, getAllPitches).patch(adminAuth, updatePitch)

// plan
// adminRoutes.route('/plan').post(adminAuth, createPlan).get(adminAuth, getAllPlans).patch(adminAuth, updatePlan)
// adminRoutes.route('/plan/:id').get(adminAuth, getPlan).delete(adminAuth, deletePlan);

// enquiry
// adminRoutes.route('/enquiry').get(adminAuth, getAllEnquiries).patch(adminAuth, updateEnquiry)

// app settings
adminRoutes.patch("/update-general-settings", adminAuth, upload.fields([
  { name: 'logo', maxCount: 1 }, 
  { name: 'favicon', maxCount: 1 },
  { name: 'heroBackground', maxCount: 1 },
  { name: 'aboutImg', maxCount: 1 },
  { name: 'popupImg', maxCount: 1 }
]), settingsController.addorUpdateGeneralData);
adminRoutes.get("/get-general-details", adminAuth, settingsController.getAllGeneralData);

// page
// adminRoutes
//   .route("/page")
//   .post(adminAuth, createPage)
//   .get(adminAuth, getAllPages)
//   .patch(adminAuth, updatePage);
// adminRoutes
//   .route("/page/:id")
//   .get(adminAuth, getPage)
//   .delete(adminAuth, deletePage);

// category
// adminRoutes
//   .route("/dish")
//   .post(adminAuth, createCategory)
//   .get(adminAuth, getAllDish)
//   .patch(adminAuth, updateDish);
// adminRoutes
//   .route("/dish/:id")
//   .get(adminAuth, getDish)
//   .delete(adminAuth, deleteDish);

adminRoutes
  .route("/latest-new")
  .post(adminAuth, S3Bucket.uploadDoc("news").array("file", 1), latestNews)

adminRoutes
  .route("/testimonial")
  .post(adminAuth, S3Bucket.uploadDoc("testimonial").array("file", 1), createTestimonial)

adminRoutes
  .route("/category")
  .post(adminAuth, createCategory)
  .get(getAllCategory);

adminRoutes
  .route("/category/:id")
  .get(getCategory)
  .patch(adminAuth, updateCategory)
  .delete(adminAuth, deleteCategory);

// item
adminRoutes
  .route("/item")
  .post(adminAuth, S3Bucket.uploadDoc("item").array("file", 1), createItem)
  .get(getAllitem);

adminRoutes
  .route("/item/:id")
  .get(getItem)
  .patch(adminAuth, updateItem)
  .delete(adminAuth, deleteItem);

module.exports = adminRoutes;
