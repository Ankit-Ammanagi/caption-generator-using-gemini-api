const jwt = require('jsonwebtoken');
const userModel = require('../models/user.model');


async function authMiddleware(req, res, next) {
    const token = req.cookies.token;


    if (!token) {
        return res.status(401).json({
            message: "unauthorized access"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
        const user = await userModel.findOne({ _id: decoded._id });
        req.user = user;
        next();

    } catch (error) {
        res.status(400).json({
            message: "Invalid toke, pls login again"
        })
    }
}

module.exports = authMiddleware