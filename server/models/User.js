const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },

    password: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        default: ""
    },

    address: {
        type: String,
        default: ""
    },

    profileImage: {
        type: String,
        default: ""
    },

    department: {
        type: String,
        default: ""
    },

    role: {
        type: String,
        default: "user"
    },

    isVerified: {
        type: Boolean,
        default: true
    },

    isActive: {
        type: Boolean,
        default: true
    }

},
{
    timestamps: true
});

module.exports = mongoose.model("User", userSchema);