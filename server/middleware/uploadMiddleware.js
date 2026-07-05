const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Create upload folders if they don't exist
const imageDir = "uploads/images";
const videoDir = "uploads/videos";
const audioDir = "uploads/audio";

[imageDir, videoDir, audioDir].forEach((dir) => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

// Storage Configuration
const storage = multer.diskStorage({
    destination: function (req, file, cb) {

        if (file.mimetype.startsWith("image")) {
            cb(null, imageDir);
        }

        else if (file.mimetype.startsWith("video")) {
            cb(null, videoDir);
        }

        else if (file.mimetype.startsWith("audio")) {
            cb(null, audioDir);
        }

        else {
            cb(new Error("Unsupported File Type"), false);
        }

    },

    filename: function (req, file, cb) {

        const uniqueName =
            Date.now() +
            "-" +
            Math.round(Math.random() * 1e9) +
            path.extname(file.originalname);

        cb(null, uniqueName);

    }
});

// Allowed File Types
const fileFilter = (req, file, cb) => {

    const allowedTypes = [

        // Images
        "image/jpeg",
        "image/jpg",
        "image/png",

        // Videos
        "video/mp4",
        "video/quicktime", // .mov
        "video/x-msvideo", // .avi

        // Audio
        "audio/mpeg",      // .mp3
        "audio/mp3",
        "audio/wav",
        "audio/x-wav",
        "audio/aac",
        "audio/mp4",       // .m4a
        "audio/x-m4a"

    ];

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Only Image, Video and Audio files are allowed."), false);
    }

};

// Upload Configuration
const upload = multer({

    storage,

    fileFilter,

   limits: {

    fileSize: 1024 * 1024 * 1024 // 1 GB per file

}

});

module.exports = upload;