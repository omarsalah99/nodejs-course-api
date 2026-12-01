const { body } = require('express-validator')

const registerSchema = () => {
    return [
        body("firstName")
            .notEmpty()
            .withMessage("First Name is requierd"),
        body("lastName")
            .notEmpty()
            .withMessage("Last Name is requierd"),
        body("email")
            .notEmpty()
            .withMessage("Email is requierd"),
        body("password")
            .notEmpty()
            .withMessage("Password is requierd"),
        body("role")
            .notEmpty()
            .withMessage("Role is requierd"),
    ]
}
const loginSchema = () => {
    return [
        body("email")
            .notEmpty()
            .withMessage("Email is requierd"),
        body("password")
            .notEmpty()
            .withMessage("Password is requierd")
    ]
}

module.exports = {
    registerSchema, loginSchema
}