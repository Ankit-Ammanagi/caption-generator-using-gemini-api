const express = require('express');
const multer = require('multer')
const authMiddleware = require('../middlewares/auth.middleware');
const createPostController = require('../controllers/post.controller');

const upload = multer({ storage: multer.memoryStorage() })

const route = express.Router();

route.post('/',
    authMiddleware,
    upload.single("image"),
    createPostController
);

module.exports = route