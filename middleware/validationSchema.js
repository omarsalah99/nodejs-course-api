const { body } = require('express-validator')

const validationSchema = () => {
    return [
        body("title")
            .notEmpty()
            .withMessage("Title is requierd")
            .isLength({ min: 4, max: 20 })
            .withMessage("Title must be between 4 and 20 characters"),
        body("price")
            .notEmpty()
            .withMessage("Price is requierd")
    ]
}

module.exports = {
    validationSchema
}