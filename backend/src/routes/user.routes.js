const express = require('express');
const { registerController } = require('../controllers/user.controllers');
const route = express.Router();

route.post('/register',registerController);

module.exports = route