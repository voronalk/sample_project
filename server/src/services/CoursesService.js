const { Course, Lesson, UserProgress, Question, Answer } = require('../../db/models');
const { Op } = require('sequelize');

class CoursesService {
  static async getAllCourses() {
    const courses = await Course.findAll({
      include: [
        {
          model: Lesson,
          as: 'lessons',
        },
        {
          model: UserProgress,
          as: 'progresses',
        },
      ],
    });
    return courses.map((course) => ({
      ...JSON.parse(JSON.stringify(course.get())),
      lessons: course.lessons.toSorted((a, b) => a.orderIndex - b.orderIndex),
      progress:
        course.progresses.length > 0
          ? {
              ...JSON.parse(JSON.stringify(course.progresses[0])),
              percentage: Math.floor(
                (100 * course.progresses[0].currentLessonIndex) / course.lessons.length,
              ),
            }
          : null,
    }));
  }

  static async getCourseLessons(courseId, userId) {
    const course = await Course.findOne({
      where: { id: courseId },
      include: [
        {
          model: Lesson,
          as: 'lessons',
        },

      ],
    });
    const progress = await UserProgress.findOne({
      where: {
        courseId, userId
      }
    })
    console.log({ course: JSON.parse(JSON.stringify(course)) });
    const info = await this.getCoursePercentage(courseId, userId);
    return { ...JSON.parse(JSON.stringify(course)), info, progress };
  }

  static async getLessonByCourseAndIndex(courseId, lessonIndex, userId) {
    const targetCourse = await this.getCourseLessons(courseId, userId);
    const targetLesson = await Lesson.findOne({
      where: {
        orderIndex: lessonIndex,
        courseId,
      },
      include: [
        {
          model: Question,
          as: 'question',
          include: {
            model: Answer,
            as: 'answers',
          },
        },
      ],
    });
    const courseCopy = JSON.parse(JSON.stringify(targetCourse));
    return {
      ...courseCopy,
      lessons: courseCopy.lessons.map((lesson) =>
        lesson.orderIndex === Number(lessonIndex) ? targetLesson : lesson,
      ),
    };
    // const info = await this.getCoursePercentage(courseId);
    // return { ...targetLesson.get(), info };
  }

  static async getCoursePercentage(id, userId) {
    const targetCourse = await Course.findOne({
      where: {
        id,
      },
      include: [
        {
          model: Lesson,
          as: 'lessons',
        },
        {
          model: UserProgress,
          as: 'progresses',
          where: {
            userId,
          },
        },
      ],
    });
    if (!targetCourse?.progresses || targetCourse.progresses.length === 0) return null;
    const percentage = Math.floor(
      (100 * targetCourse.progresses[0].currentLessonIndex) / targetCourse.lessons.length,
    );
    return { percentage, isCompleted: percentage === 100 };
  }

  static async searchCourses(searchParams) {
    const { query, difficulty } = searchParams;
    const whereClause = {};

    if (query) {
      whereClause[Op.or] = [
        { title: { [Op.iLike]: `%${query}%` } },
        { description: { [Op.iLike]: `%${query}%` } },
      ];
    }

    if (difficulty) {
      whereClause.difficulty = difficulty;
    }

    const courses = await Course.findAll({
      where: whereClause,
      include: [
        {
          model: Lesson,
          attributes: ['id', 'title', 'order'],
        },
      ],
    });
    return courses;
  }

  static async startCourse(courseId, userId) {
    const course = await Course.findByPk(courseId);
    if (!course) {
      throw new Error('Course not found');
    }

    const existingProgress = await UserProgress.findOne({
      where: { courseId, userId },
    });

    if (existingProgress) {
      throw new Error('User already started this course');
    }

    const userProgress = await UserProgress.create({
      courseId,
      currentLessonIndex: 0,
      userId,
    });

    return userProgress;
  }
}

module.exports = CoursesService;
