const User = require("../models/User");
const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ==========================================
// Generate JWT Token
// ==========================================
const generateToken = (id, role) => {
    return jwt.sign(
        {
            id,
            role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "7d"
        }
    );
};

// ==========================================
// Register User
// ==========================================
exports.registerUser = async (req, res) => {

    try {

        const {
            name,
            email,
            password,
            phone,
            department
        } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword,
            phone,
            department
        });

        const userResponse = newUser.toObject();
        delete userResponse.password;

        res.status(201).json({
            success: true,
            message: "Registration Successful",
            token: generateToken(newUser._id, "user"),
            user: userResponse
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ==========================================
// Register Admin
// ==========================================
exports.registerAdmin = async (req, res) => {

    try {

        const {
            name,
            email,
            password,
            department
        } = req.body;

        const existingAdmin = await Admin.findOne({ email });

        if (existingAdmin) {
            return res.status(400).json({
                success: false,
                message: "Admin already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const admin = await Admin.create({
            name,
            email,
            password: hashedPassword,
            department,
            role: "admin"
        });

        const adminResponse = admin.toObject();
        delete adminResponse.password;

        res.status(201).json({
            success: true,
            message: "Admin registered successfully",
            token: generateToken(admin._id, "admin"),
            admin: adminResponse
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ==========================================
// User Login
// ==========================================
exports.loginUser = async (req, res) => {

    try {

        const {
            email,
            password
        } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        if (!user.isActive) {
    return res.status(403).json({
        success: false,
        message: "Your account has been deactivated"
    });
}

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid Password"
            });
        }

        const userResponse = user.toObject();
        delete userResponse.password;

        res.status(200).json({
            success: true,
            token: generateToken(user._id, "user"),
            user: userResponse
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ==========================================
// Admin Login
// ==========================================
exports.loginAdmin = async (req, res) => {

    try {

        const {
            email,
            password
        } = req.body;

        const admin = await Admin.findOne({ email });

        if (!admin) {
            return res.status(404).json({
                success: false,
                message: "Admin not found"
            });
        }

        const isMatch = await bcrypt.compare(password, admin.password);

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Wrong Password"
            });
        }

        const adminResponse = admin.toObject();
        delete adminResponse.password;

        res.status(200).json({
            success: true,
            token: generateToken(admin._id, "admin"),
            admin: adminResponse
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};