const express = require('express');
const CoursesController = require('../controllers/coursesController');
const verifyAccessToken = require('../middlewares/verifyAccessToken');
const isIdValid = require('../middlewares/isIdValid');
const verifyLessonAvailability = require('../middlewares/verifyLessonAvailability');

const coursesRouter = express.Router();

coursesRouter.get('/', CoursesController.getAllCourses);
coursesRouter.get('/search', CoursesController.searchCourses);
coursesRouter.get(
  '/:courseId/lessons',
  isIdValid('courseId'),
  verifyAccessToken,
  CoursesController.getCourseLessons,
);
coursesRouter.get(
  '/:courseId/lessons/:lessonIndex', // req.params
  isIdValid('courseId'),
  isIdValid('lessonIndex'),
  verifyAccessToken, // res.locals.user
  verifyLessonAvailability,
  CoursesController.getCourseLessonByIndex,
);
coursesRouter.post(
  '/:courseId/start',
  isIdValid('courseId'),
  verifyAccessToken,
  // checkOwner,
  CoursesController.startCourse,
);

module.exports = coursesRouter;
