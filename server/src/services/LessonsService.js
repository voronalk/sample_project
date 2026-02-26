const { Lesson, UserProgress, Question, Answer } = require('../../db/models');

class LessonsService {
  static async getOneLesson(lessonId, userId) {
    const lesson = await Lesson.findByPk(lessonId);
    if (!lesson) {
      throw new Error('Lesson not found');
    }
    return lesson;
  }

  static async checkAnswer(questionId, answerId, userId) {
    const question = await Question.findByPk(questionId, {
      include: [
        {
          model: Answer,
          as: 'answers',
        },
      ],
    });

    if (!question) {
      throw new Error('Question not found');
    }

    const { isCorrect } = question.answers.find((answ) => answ.id === Number(answerId));

    if (isCorrect) {
      const lesson = await Lesson.findByPk(question.lessonId);
      const userProgress = await UserProgress.findOne({
        where: {
          userId,
          courseId: lesson.courseId,
        },
      });

      if (userProgress && userProgress.currentLessonIndex <= lesson.orderIndex) {
        await userProgress.update({
          currentLessonIndex: lesson.orderIndex + 1,
        });
      }
    }

    return { isCorrect };
  }
}

module.exports = LessonsService;
