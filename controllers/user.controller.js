const userService = require("../services/user.service");

// Remove password hashes from API responses
const sanitizeUser = (user) => {
const data = user.toObject ? user.toObject() : { ...user };

delete data.password;

return data;
};

// Register a normal user
exports.registerUser = async (req, res, next) => {
try {
const userData = {
first_name: req.body.first_name,
last_name: req.body.last_name,
email: req.body.email,
password: req.body.password,
summary: req.body.summary,
image: req.file ? `/uploads/${req.file.filename}` : null,
};

const user = await userService.registerUser(userData);

return res.status(201).json({
  success: true,
  message: "User created successfully.",
  data: sanitizeUser(user),
});

} catch (error) {
next(error);
}
};

// Create a user with a specified role
exports.createUser = async (req, res, next) => {
try {
const userData = {
first_name: req.body.first_name,
last_name: req.body.last_name,
email: req.body.email,
password: req.body.password,
summary: req.body.summary,
role: req.body.role,
image: req.file ? `/uploads/${req.file.filename}` : null,
};


const user = await userService.createUser(userData);

return res.status(201).json({
  success: true,
  message: "User created successfully.",
  data: sanitizeUser(user),
});


} catch (error) {
next(error);
}
};

// Get a single user
exports.getUserById = async (req, res, next) => {
try {
const user = await userService.getUserById(req.params.id);


return res.status(200).json({
  success: true,
  message: "User retrieved successfully.",
  data: sanitizeUser(user),
});


} catch (error) {
next(error);
}
};

// Get all users
exports.getAllUsers = async (req, res, next) => {
try {
const users = await userService.getAllUsers();


return res.status(200).json({
  success: true,
  message: "Users retrieved successfully.",
  data: users.map(sanitizeUser),
});


} catch (error) {
next(error);
}
};

// Delete a user
exports.deleteUser = async (req, res, next) => {
try {
const user = await userService.deleteUser(req.params.id);


return res.status(200).json({
  success: true,
  message: "User deleted successfully.",
  data: sanitizeUser(user),
});


} catch (error) {
next(error);
}
};

// Login
exports.loginUser = async (req, res, next) => {
try {
const user = await userService.loginUser(
req.body.email,
req.body.password
);


return res.status(200).json({
  success: true,
  message: "Login successful.",
  data: sanitizeUser(user),
});


} catch (error) {
next(error);
}
};

// Administrator login
exports.adminLogin = async (req, res, next) => {
try {
const user = await userService.adminLogin(
req.body.email,
req.body.password
);


return res.status(200).json({
  success: true,
  message: "Login successful.",
  data: sanitizeUser(user),
});


} catch (error) {
next(error);
}
};

// Update a user
exports.updateUser = async (req, res, next) => {
try {
const updateData = {
first_name: req.body.first_name,
last_name: req.body.last_name,
email: req.body.email,
password: req.body.password,
summary: req.body.summary,
};


if (req.file) {
  updateData.image = `/uploads/${req.file.filename}`;
}

const user = await userService.updateUser(
  req.params.id,
  updateData
);

return res.status(200).json({
  success: true,
  message: "User updated successfully.",
  data: sanitizeUser(user),
});


} catch (error) {
next(error);
}
};

// Edit profile
exports.editProfile = async (req, res, next) => {
try {
const updateData = {
first_name: req.body.first_name,
last_name: req.body.last_name,
email: req.body.email,
password: req.body.password,
summary: req.body.summary,
};


if (req.file) {
  updateData.image = `/uploads/${req.file.filename}`;
}

const user = await userService.updateUser(
  req.params.id,
  updateData
);

return res.status(200).json({
  success: true,
  message: "Profile updated successfully.",
  data: sanitizeUser(user),
});


} catch (error) {
next(error);
}
};
