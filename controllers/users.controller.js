const { validationResult } = require('express-validator');
const User = require('../models/user.model')
const status = require('../utils/httpStatusText');
const bcryptjs = require('bcryptjs')
const generateJWT = require('../utils/generateJWT');


const getUserData = async (req, res) => {
    const userData = await User.find({}, { "__v": false })
    res.status(200).json({
        status: status.SUCCESS,
        data: { userData },
        message: "All Users"
    })
}
const register = async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        const message = errors.array().map(arrayMsg => arrayMsg.msg)
        return res.status(400).json({
            status: status.FAIL,
            data: [],
            message: message
        });
    }
    try {
        const { firstName, lastName, email, password, role } = req.body
        const userEmail = await User.findOne({ email: email })
        if (userEmail) {
            return res.status(409).json({
                status: status.FAIL,
                data: [],
                message: "Email already exists"
            })
        }
        const hashedPassword = await bcryptjs.hash(password, 10)
        const newUser = new User({
            firstName, lastName, email, password: hashedPassword, role,
            avatar: req.file.filename
        })
        const token = await generateJWT({ email: newUser.email, id: newUser._id, role: newUser.role })
        newUser.token = token
        await newUser.save()
        const { _id, __v, password: userPassword, ...userData } = newUser.toObject()

        res.status(201).json({
            status: status.SUCCESS,
            data: userData,
            message: "Register successfully"
        })
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                status: status.FAIL,
                data: [],
                message: "Email already exists"
            })
        }

        res.status(500).json({
            status: status.ERROR,
            data: [],
            message: error.message
        })
    }
}
const login = async (req, res) => {
    try {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            const message = errors.array().map(error => error.msg)

            return res.status(400).json({
                status: status.FAIL,
                data: [],
                message: message
            })
        }

        const { email, password } = req.body

        // Check if user exists
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(401).json({
                status: status.FAIL,
                data: [],
                message: "Invalid email"
            })
        }

        // Compare password 
        const isPasswordCorrect = await bcryptjs.compare(
            password,
            user.password
        )
        if (!isPasswordCorrect) {
            return res.status(401).json({
                status: status.FAIL,
                data: [],
                message: "Invalid password"
            })
        }
        const token = await generateJWT({ email: user.email, id: user._id, role: user.role })
        user.token = token
        // Remove sensitive fields
        // const { password: userPassword, __v, _id, ...userData } = user.toObject()
        return res.status(200).json({
            status: status.SUCCESS,
            data: { token: token },
            message: "Login Successfully"
        })

    } catch (error) {
        return res.status(500).json({
            status: status.ERROR,
            data: [],
            message: error.message
        })
    }
}
module.exports = {
    getUserData,
    register,
    login
}