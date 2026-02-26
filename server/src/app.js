const express = require('express');
const coursesRouter = require('./routes/coursesRouter');
const lessonsRouter = require('./routes/lessonsRouter');
const userProgressRouter = require('./routes/userProgressRouter');
const authRouter = require('./routes/authRouter');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');

const app = express();

app.use(express.json());
app.use(morgan('dev'));
app.use(cookieParser());

app.use('/api/auth', authRouter);
app.use('/api/courses', coursesRouter);
app.use('/api/lessons', lessonsRouter);
app.use('/api/progress', userProgressRouter);

module.exports = app;
