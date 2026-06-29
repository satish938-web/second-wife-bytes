const mongoose = require("mongoose");
const mongooseAggregatePaginate = require("mongoose-aggregate-paginate");

const FileSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
        fieldname: { type: String },
        originalname: { type: String, },
        encoding: { type: String },
        mimetype: { type: String },

        size: { type: Number },

        bucket: { type: String, },
        key: { type: String, },   // path inside bucket
        acl: { type: String, },

        contentType: { type: String },
        contentDisposition: { type: String },
        contentEncoding: { type: String },
        storageClass: { type: String },
        serverSideEncryption: { type: String },

        metadata: { type: Object },

        location: { type: String, }, // full URL

        etag: { type: String },

        createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
        status: { type: String, trim: true, default: "active", enum: ["active", "inactive"], index: true },
        isDeleted: { type: Boolean, default: false, index: true },
    },
    { timestamps: true }
);

FileSchema.plugin(mongooseAggregatePaginate);

const FileModel = mongoose.model("File", FileSchema);
module.exports = { FileModel };
