// const userRoles = require('../utils/userRoles')
const httpStatusText = require('../utils/httpStatusText')

module.exports = (...roles) => {
    return (req, res, next) => {

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                status: httpStatusText.FAIL,
                message: "You are not allowed to access this route"
            })
        }

        next()
    }
}