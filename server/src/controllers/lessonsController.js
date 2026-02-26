const LessonsService = require('../services/LessonsService');

class LessonsController {
  static async getOneLesson(req, res) {
    try {
      const { lessonId } = req.params;
      const userId = res.locals.user.id;
      const lesson = await LessonsService.getOneLesson(lessonId, userId);
      res.json(lesson);
    } catch (err) {
      if (err.message === 'Lesson not found') {
        return res.status(404).json({ message: err.message });
      }
      res.status(500).json({ message: err.message });
    }
  }

  static async checkAnswer(req, res) {
    try {
      const { questionId, answerId } = req.body;
      const userId = res.locals.user.id;
      const result = await LessonsService.checkAnswer(questionId, answerId, userId);
      res.json(result);
    } catch (err) {
      console.log(err);
      if (err.message === 'Question not found') {
        return res.status(404).json({ message: err.message });
      }
      res.status(500).json({ message: err.message });
    }
  }
}

module.exports = LessonsController;
