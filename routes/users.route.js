const express = require("express")
const router = express.Router()
const usersController = require('../controllers/users.controller')
const { loginSchema, registerSchema } = require('../middleware/userSchema')
const verfiyToken = require('../middleware/verfiyToken')
const multer = require('multer')
const formDataParser = multer().none()
const upload = multer({
    storage: multer.diskStorage({
        destination: (req, file, cb) => {
            cb(null, 'uploads')
        },
        filename: (req, file, cb) => {
            const extention = file.mimetype.split('/')[1]
            const filename = `user-${Date.now()}.${extention}`
            cb(null, filename)
        }
    }),
    fileFilter: (req, file, cb) => {
        const allowedTypes = [
            'image/png',
            'image/jpeg',
            'image/jpg',
            'image/webp',
        ]
        if (allowedTypes.includes(file.mimetype)) {
            return cb(null, true)
        } else {

            const error = new Error('Only JPG, PNG and WEBP images are allowed')
            error.statusCode = 400

            return cb(error)
        }
    }
})

router.route('/')
    .get(usersController.getUserData)
router.route('/register')
    .post(upload.single('avatar'), registerSchema(), usersController.register)
router.route('/login')
    .post(formDataParser, loginSchema(), usersController.login)

module.exports = {
    router
}