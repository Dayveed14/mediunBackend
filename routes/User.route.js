const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const userController = require("../controllers/user.controller");

// Import your existing authentication middleware.
// Adjust this path and the function names to match your project.
// const { verifyToken, authorize } = require("../middleware/auth");

// 1. Register a normal user
router.post(
"/register",
upload.single("image"),
userController.registerUser
);

// 2. Create a user with a specified role.
// Protect this endpoint with admin authorization before using it.
// Example:
// router.post("/", verifyToken, authorize("admin"), upload.single("image"), userController.createUser);
router.post(
"/",
upload.single("image"),
userController.createUser
);

// 3. Get all users
router.get("/", userController.getAllUsers);

// 4. Get a single user by ID
router.get("/:id", userController.getUserById);

// 5. Delete a user by ID
// Add authentication and appropriate authorization.
router.delete("/:id", userController.deleteUser);

// 6. Login
router.post("/login", userController.loginUser);

// 7. Update a user
// Add authentication and appropriate authorization.
router.put(
"/:id",
upload.single("image"),
userController.updateUser
);

// 8. Edit profile
// Add authentication and enforce ownership of the profile.
router.put(
"/editprofile/:id",
upload.single("image"),
userController.editProfile
);

// 9. Administrator login
router.post("/adminlogin", userController.adminLogin);

module.exports = router;
