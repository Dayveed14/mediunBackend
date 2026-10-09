const multer = require("multer");
const path = require("path");
const fs = require("fs");

const uploadDirectory = path.join(__dirname, "..", "uploads");

// Create the uploads directory if it doesn't exist.
fs.mkdirSync(uploadDirectory, { recursive: true });

const storage = multer.diskStorage({
destination: (req, file, cb) => {
cb(null, uploadDirectory);
},

filename: (req, file, cb) => {
const extension = path.extname(file.originalname).toLowerCase();

cb(
  null,
  `${file.fieldname}-${Date.now()}${extension}`
);

},
});

const upload = multer({
storage,
limits: {
fileSize: 5 * 1024 * 1024,
},
fileFilter: (req, file, cb) => {
const allowedTypes = [
"image/jpeg",
"image/png",
"image/webp",
];

if (!allowedTypes.includes(file.mimetype)) {
  return cb(new Error("Only JPEG, PNG, and WebP images are allowed."));
}

cb(null, true);

},
});

module.exports = upload;
