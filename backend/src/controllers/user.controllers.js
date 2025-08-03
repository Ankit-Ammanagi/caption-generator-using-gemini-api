const userModel = require("../models/user.model");

async function registerController(req, res) {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "pls enter valid credentials" })
    }

    const doUserExist = await userModel.findOne({ username });

    if (doUserExist) {
        return res.status(400).json({ message: "user already exist" });
    }

    const hashPassword = await userModel.hashPassword(password);

    const user = await userModel.create({
        username,
        password: hashPassword
    })

    const token = user.generateAuthToken();

    res.cookie("token", token);

    res.status(201).json({ message: "user created successfully" })
}

async function loginController(req, res) {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "invalid username or password" })
    }

    const user = await userModel.findOne({ username });

    if (!user) {
        return res.status(400).json({ message: "user does not exist" })
    }

    const isPasswordCorrect = await user.comparePassword(password);

    if (!isPasswordCorrect) {
        return res.status(400).json({ message: "invalid username or password" })
    }

    const token = await user.generateAuthToken();

    res.cookie("token", token);

    res.status(200).json({
        message: "user logged in successfully",
        user
    })
}

module.exports = { registerController,loginController }