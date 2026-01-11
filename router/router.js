const express = require("express")
const userController = require("../controller/userController")
const projectController = require("../controller/projectController")
const jwtMiddleware = require("../middleware/jwtMiddleware")
const multerMiddleware = require("../middleware/multerMiddleware")



const router = new express.Router()
router.post("/register", userController.registerController)
router.post("/login",userController.loginController)
router.post("/addProject",jwtMiddleware,multerMiddleware.single("projectimg"),projectController.addProjectController)
router.get("/getthreeProject",projectController.getOnlyThreeProjects)

router.get("/getAllProjects",jwtMiddleware,projectController.getAllProjets)
router.get("/projectById",jwtMiddleware,projectController.getProjectByID)

router.put("/edit/:id/project",jwtMiddleware,multerMiddleware.single("projectimg"),projectController.editProjectController)
router.delete("/delete/:id/project",jwtMiddleware,projectController.deleteProject)

router.put("/edituserprofile",jwtMiddleware,multerMiddleware.single("profilePic"),userController.editUserProfile)

module.exports = router