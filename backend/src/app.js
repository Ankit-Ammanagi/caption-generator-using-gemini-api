const express = require('express');
const cookieParser = require('cookie-parser');
const userRoutes = require('./routes/user.routes')
const postRoutes = require('./routes/post.routes')

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', userRoutes);
app.use('/api/post', postRoutes);

module.exports = app;