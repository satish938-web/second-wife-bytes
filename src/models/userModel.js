const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        name: { type: String, default: '', trim: true, },
        email: { type: String, unique: [true, '{PATH} should be unique'], index: true, sparse: true, trim: true, lowercase: true, },
        password: { type: String, default: '' },
        phone_number: { type: Number, trim: true, default: null },
        resetpasswordToken:{type:String},
        resetpasswordExpire:{type:Date},

        otp: { type: Number, },
        otp_expiry: { type: Date },
        isverified:{type:Boolean,default:false},
        profile_image: { type: String, default: '' },

        // agency_name: { type: String, default: '' },
        // owner_name: { type: String, default: '' },
        // influencers_range: { type: String, default: '' },
        // address: { type: String, default: '' },
        // about_agency: { type: String, default: '' },

        // status: { type: String, default: 'active', enum: ['active', 'inactive'] },
        // is_deleted: { type: Boolean, default: false },
        // is_suspended: { type: Boolean, default: false },
    },
    {
        timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
        collection: 'user',
    }
);

userSchema.pre('save', async function (next) {
    if (this.isModified('password')) {
        const bcrypt = require('bcrypt');
        const saltRounds = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, saltRounds);
    }
    next();
});

const User = mongoose.model('User', userSchema);
module.exports = User;