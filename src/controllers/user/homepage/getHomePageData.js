const SystemSetting = require('../../../models/systemSettingModel');
const MenuItem = require('../../../models/menuItem');
const NewsItem = require('../../../models/newsItem');
const Category = require('../../../models/categoryItem');
const Testimonial = require('../../../models/testimonialModel');

const getHomePageData = async (req, res, next) => {
    try {
        const systemSetting = await SystemSetting.findOne();
        
        // Fetch featured dishes (using limit of 6 as per typical UI needs, adjust if needed)
        const featuredDishes = await MenuItem.find({ status: 'active', is_deleted: false }).populate("categoryId").limit(6);
        
        // Fetch latest news
        const latestNews = await NewsItem.find({ status: 'active', is_deleted: false }).limit(3).sort({ created_at: -1 });
        // Fetch Categories for "Order Online"
        const categories = await Category.find({ status: 'active', is_deleted: false }).lean();
        const orderOnlineData = [];
        for (const cat of categories) {
            // Find one active item to extract its image for the category presentation
            const sampleItem = await MenuItem.findOne({ categoryId: cat._id, status: 'active', is_deleted: false }).lean();
            
            orderOnlineData.push({
                ...cat,
                image: sampleItem?.image || cat.image || "", // Use item's image, fallback to category image
                // Do not include the large 'items' array. Frontend will fetch items on-demand.
            });
        }
        
        // Fetch active testimonials
        const testimonials = await Testimonial.find({ status: 'active', is_deleted: false }).sort({ createdAt: -1 }).lean();
                 
        // Build the home page data as a single object (easier for frontend to destructure)
        const homepageData = {
            hero: systemSetting || {},
            orderOnlineCategories: orderOnlineData || [],
            featuredDishes: featuredDishes || [],
            latestNews: latestNews || [],
            testimonials: testimonials || []
        };

        res.status(200).json({
            success: true,
            status: true,
            message: "Homepage data fetched successfully",
            data: homepageData
        });

    } catch (error) {
        next(error);
    }
};

module.exports = getHomePageData;
