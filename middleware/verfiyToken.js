const jwt = require('jsonwebtoken')
const httpStatusText = require('../utils/httpStatusText')
verfiyToken = (req, res, next) => {
    const authHeaders = req.headers['Authorization'] || req.headers['authorization']
    if (!authHeaders || !authHeaders.startsWith('Bearer ')) {
        res.status(401).json({
            status: httpStatusText.ERROR,
            message: "Token is Required"
        })
    }
    const token = authHeaders.split(' ')[1]
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)
        req.user = decoded
        next()
    } catch (error) {
        return res.status(500).json({
            status: httpStatusText.FAIL,
            message: "Invalid Token"
        })
    }
}

module.exports = verfiyToken