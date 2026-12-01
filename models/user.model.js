const mongoose = require('mongoose')
const validator = require('validator')
const userRoles = require('../utils/userRoles')

const usersSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        validate: {
            validator: validator.isEmail,
            message: 'Please provide a valid email'
        }
    },
    password: {
        type: String,
        required: true
    },
    token: {
        type: String,
    },
    role: {
        type: String,
        required: true,
        enum: [
            userRoles.USER,
            userRoles.ADMIN,
            userRoles.MODERATOR
        ]
    },
    avatar: {
        type: String,
        default: 'uploads/profile.png'

    }
})

module.exports = mongoose.model('User', usersSchema)