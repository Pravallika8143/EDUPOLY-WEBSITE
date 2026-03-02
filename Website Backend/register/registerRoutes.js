const express = require("express");
const router = express.Router();
const registerController = require("../register/registerControllers");
const { addCourse } = require("../user/userControllers"); 
const adminAuth = require("../middleware/adminAuth");
const userAuth = require("../middleware/userAuth");
const { registerUser } = require("../user/userControllers");

router.post("/add", userAuth, registerController.addRegister); 
router.get("/all", adminAuth, registerController.getAllRegisters);
router.get("/get/:id", registerController.getRegisterById);
router.put("/update/:id", registerController.updateRegister);
router.delete("/delete/:id", registerController.deleteRegister);
router.post("/register", userAuth, registerUser);
router.post("/addcourse", userAuth, registerController.addCourse);
router.get("/user-courses/:id", registerController.getUserCourses);
router.get("/byUser/:id",registerController.getByUserId);
router.post("/create",registerController.createRegister);
router.get("/register/new-count", userAuth, registerController.getNewRegistrations);
router.put("/register/clear-new", userAuth, registerController.clearNewRegistrations);

module.exports = router;