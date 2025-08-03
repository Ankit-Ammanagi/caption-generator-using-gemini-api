const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs')

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: true,
        required: true,
        minLength: [3, "user name should be atleast of 3 characters"]
    },
    password: {
        type: String,
        required: true,
        minLength: [3, "password should be atleast of e characters"]
    }
})

userSchema.methods.generateAuthToken = () => {
    const token = jwt.sign({ _id: this._id }, process.env.JWT_SECRET_KEY, { expiresIn: '24h' });
    return token;
}

userSchema.methods.comparePassword = (password) => {
    return bcrypt.compare(password, this.password);
}

userSchema.statics.hashPassword = (password) => {
    return bcrypt.hash(password, 10)
}

module.exports = mongoose.model("user", userSchema)