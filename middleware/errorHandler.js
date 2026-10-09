module.exports = (err, req, res, next) => {
console.error(err);

if (err.name === "CastError") {
return res.status(400).json({
success: false,
message: "Invalid ID format.",
});
}

if (err.code === 11000) {
return res.status(409).json({
success: false,
message: "A record with that value already exists.",
});
}

if (err instanceof require("multer").MulterError) {
return res.status(400).json({
success: false,
message: "File upload failed.",
});
}

const statusCode = err.statusCode || 500;

return res.status(statusCode).json({
success: false,
message:
statusCode >= 500
? "An unexpected server error occurred."
: err.message,
});
};
