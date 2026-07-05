const User = require("../models/User");
const bcrypt = require("bcryptjs");

// =========================================
// Create Admin
// =========================================
exports.createAdmin = async (req, res) => {
    try {
        const { name, email, password, phone, department } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Name, email and password are required"
            });
        }

        const existingAdmin = await User.findOne({ email });

        if (existingAdmin) {
            return res.status(400).json({
                success: false,
                message: "Email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const admin = await User.create({
            name,
            email,
            password: hashedPassword,
            phone,
            department,
            role: "admin",
            isActive: true
        });

        const adminData = admin.toObject();
        delete adminData.password;

        res.status(201).json({
            success: true,
            message: "Admin created successfully",
            admin: adminData
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// =========================================
// Get All Admins
// =========================================
exports.getAllAdmins = async (req, res) => {
    try {

        const admins = await User.find({ role: "admin" })
            .select("-password")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: admins.length,
            admins
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


// =========================================
// Get Admin By ID
// =========================================
exports.getAdminById = async (req, res) => {

    try {

        const admin = await User.findOne({
            _id: req.params.id,
            role: "admin"
        }).select("-password");

        if (!admin) {
            return res.status(404).json({
                success: false,
                message: "Admin not found"
            });
        }

        res.status(200).json({
            success: true,
            admin
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// =========================================
// Update Admin
// =========================================
exports.updateAdmin = async (req, res) => {

    try {

        const { name, phone, department } = req.body;

        const admin = await User.findOne({
            _id: req.params.id,
            role: "admin"
        });

        if (!admin) {
            return res.status(404).json({
                success: false,
                message: "Admin not found"
            });
        }

        if (name) admin.name = name;
        if (phone) admin.phone = phone;
        if (department) admin.department = department;

        await admin.save();

        const adminData = admin.toObject();
        delete adminData.password;

        res.status(200).json({
            success: true,
            message: "Admin updated successfully",
            admin: adminData
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// =========================================
// Delete Admin
// =========================================
exports.deleteAdmin = async (req, res) => {

    try {

        const admin = await User.findOne({
            _id: req.params.id,
            role: "admin"
        });

        if (!admin) {
            return res.status(404).json({
                success: false,
                message: "Admin not found"
            });
        }

        await admin.deleteOne();

        res.status(200).json({
            success: true,
            message: "Admin deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// =========================================
// Activate / Deactivate Admin
// =========================================
exports.toggleAdminStatus = async (req, res) => {

    try {

        const admin = await User.findOne({
            _id: req.params.id,
            role: "admin"
        });

        if (!admin) {
            return res.status(404).json({
                success: false,
                message: "Admin not found"
            });
        }

        admin.isActive = !admin.isActive;

        await admin.save();

        res.status(200).json({
            success: true,
            message: `Admin ${admin.isActive ? "activated" : "deactivated"} successfully`,
            isActive: admin.isActive
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};