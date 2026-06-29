const mongoose = require('mongoose');
const Admin = require('./src/models/adminModel');
require('dotenv').config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.DB_STR);
    console.log("DB connected");

    const existing = await Admin.findOne({ email: 'admin@gmail.com' });
    if (existing) {
      console.log("Admin already exists");
      process.exit(0);
    }

    await Admin.create({
      name: 'Admin',
      email: 'admin@gmail.com',
      password: 'admin123',
    });

    console.log(" Admin created successfully");
    process.exit(0);

  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
};

seedAdmin();