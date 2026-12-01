const express = require("express")
const router = express.Router()
const courseController = require('../controllers/courses-controllers')
const { validationSchema } = require('../middleware/validationSchema')
const verfiyToken = require('../middleware/verfiyToken')
const allowedTo = require("../middleware/allowedTo")
const userRoles = require("../utils/userRoles")

router.route('/')
    .get(verfiyToken, allowedTo(userRoles.ADMIN), courseController.getAllCourses)
    .post(verfiyToken, validationSchema(), courseController.addNewCourse)
router.route('/:id')
    .get(courseController.getSingleCourse)
    .patch(validationSchema(), courseController.updateCoursePatch)
    .put(validationSchema(), courseController.updateCouresPut)
    .delete(courseController.deleteCourse)

module.exports = {
    router
}