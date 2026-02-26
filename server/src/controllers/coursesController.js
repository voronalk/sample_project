const CoursesService = require('../services/CoursesService');

class CoursesController {
  static async getAllCourses(req, res) {
    try {
      const courses = await CoursesService.getAllCourses();
      res.json(courses);
    } catch (err) {
      console.log(err);
      res.status(500).json({ message: err.message });
    }
  }

  static async getCourseLessons(req, res) {
    try {
      const { courseId } = req.params;
      const userId = res.locals.user.id;
      const lessons = await CoursesService.getCourseLessons(courseId, userId);
      res.json(lessons);
    } catch (err) {
      console.log(err);
      res.status(500).json({ message: err.message });
    }
  }

  static async getCourseLessonByIndex(req, res) {
    try {
      const { courseId, lessonIndex } = req.params;
      const userId = res.locals.user.id;
      const lessons = await CoursesService.getLessonByCourseAndIndex(
        courseId,
        lessonIndex,
        userId,
      );
      res.json(lessons);
    } catch (err) {
      console.log(err);
      res.status(500).json({ message: err.message });
    }
  }

  static async searchCourses(req, res) {
    try {
      const { query, difficulty } = req.query;
      const courses = await CoursesService.searchCourses({ query, difficulty });
      res.json(courses);
    } catch (err) {
      console.log(err);
      res.status(500).json({ message: err.message });
    }
  }

  static async startCourse(req, res) {
    try {
      const { courseId } = req.params;
      const userId = res.locals.user.id;
      const userProgress = await CoursesService.startCourse(courseId, userId);
      res.json(userProgress);
    } catch (err) {
      console.log(err);
      if (err.message === 'Course not found') {
        return res.status(404).json({ message: err.message });
      }
      if (err.message === 'User already started this course') {
        return res.status(400).json({ message: err.message });
      }
      res.status(500).json({ message: err.message });
    }
  }
}

module.exports = CoursesController;
