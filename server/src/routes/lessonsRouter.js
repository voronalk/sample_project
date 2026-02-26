const express = require('express');
const LessonsController = require('../controllers/lessonsController');
const isIdValid = require('../middlewares/isIdValid');
const verifyAccessToken = require('../middlewares/verifyAccessToken');

const lessonsRouter = express.Router();

lessonsRouter.get(
  '/:lessonId',
  isIdValid,
  verifyAccessToken,
  LessonsController.getOneLesson,
);
lessonsRouter.post('/check-answer', verifyAccessToken, LessonsController.checkAnswer);

module.exports = lessonsRouter;
