const User = require("../model/User.model");
const bcrypt = require("bcryptjs");

// Register a normal user
exports.registerUser = async (userData) => {
const existingUser = await User.findOne({
email: userData.email,
});

if (existingUser) {
const error = new Error("Email already exists.");
error.statusCode = 409;
throw error;
}

const hashedPassword = await bcrypt.hash(userData.password, 12);

const user = await User.create({
first_name: userData.first_name,
last_name: userData.last_name,
email: userData.email,
password: hashedPassword,
summary: userData.summary,
role: "user",
image: userData.image || null,
});

return user;
};

// Create a user with a specified role
exports.createUser = async (userData) => {
const existingUser = await User.findOne({
email: userData.email,
});

if (existingUser) {
const error = new Error("Email already exists.");
error.statusCode = 409;
throw error;
}

const hashedPassword = await bcrypt.hash(userData.password, 12);

const user = await User.create({
first_name: userData.first_name,
last_name: userData.last_name,
email: userData.email,
password: hashedPassword,
summary: userData.summary,
role: userData.role,
image: userData.image || null,
});

return user;
};

// Get a single user
exports.getUserById = async (userId) => {
const user = await User.findById(userId);

if (!user) {
const error = new Error("User not found.");
error.statusCode = 404;
throw error;
}

return user;
};

// Get all users
exports.getAllUsers = async () => {
return await User.find();
};

// Delete a user
exports.deleteUser = async (userId) => {
const user = await User.findByIdAndDelete(userId);

if (!user) {
const error = new Error("User not found.");
error.statusCode = 404;
throw error;
}

return user;
};

// Login a user
exports.loginUser = async (email, password) => {
const user = await User.findOne({ email });

if (!user) {
const error = new Error("Invalid email or password.");
error.statusCode = 401;
throw error;
}

const passwordMatches = await bcrypt.compare(password, user.password);

if (!passwordMatches) {
const error = new Error("Invalid email or password.");
error.statusCode = 401;
throw error;
}

return user;
};

// Login an administrator
exports.adminLogin = async (email, password) => {
const user = await User.findOne({ email });

if (!user) {
const error = new Error("Invalid email or password.");
error.statusCode = 401;
throw error;
}

if (user.role !== "admin") {
const error = new Error("Access forbidden. User is not an admin.");
error.statusCode = 403;
throw error;
}

const passwordMatches = await bcrypt.compare(password, user.password);

if (!passwordMatches) {
const error = new Error("Invalid email or password.");
error.statusCode = 401;
throw error;
}

return user;
};

// Update a user or profile
exports.updateUser = async (userId, updateData) => {
const user = await User.findById(userId);

if (!user) {
const error = new Error("User not found.");
error.statusCode = 404;
throw error;
}

const allowedFields = [
"first_name",
"last_name",
"email",
"summary",
];

for (const field of allowedFields) {
if (updateData[field] !== undefined) {
user[field] = updateData[field];
}
}

if (updateData.image !== undefined) {
user.image = updateData.image;
}

if (updateData.password) {
user.password = await bcrypt.hash(updateData.password, 12);
}

// Role changes should be handled by a separate,
// authenticated and authorized administrative operation.
await user.save();

return user;
};
