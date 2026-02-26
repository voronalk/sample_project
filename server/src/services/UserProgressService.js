const { UserProgress, Course, Lesson } = require('../../db/models');

class UserProgressService {
  static async getDashboardInfo() {
    const enrolledCourses = await UserProgress.findAll({
      include: [
        {
          model: Course,
          as: 'course',
          include: [
            {
              model: Lesson,
              as: 'lessons',
            },
          ],
        },
      ],
    });

    const dashboardInfo = enrolledCourses.map((progress) => {
      const totalLessons = progress.course.lessons.length;
      const completedLessons = progress.course.lessons.filter(
        (lesson) => lesson.orderIndex < progress.currentLessonIndex,
      ).length;

      return {
        nextLessonTitle: progress.course.lessons[progress.currentLessonIndex].title,
        nextLessonIndex: progress.currentLessonIndex,
        courseId: progress.courseId,
        courseTitle: progress.course.title,
        totalLessons,
        completedLessons,
        progress: Math.round((completedLessons / totalLessons) * 100),
      };
    });

    const overallProgress =
      dashboardInfo.reduce((acc, curr) => acc + curr.progress, 0) /
      (dashboardInfo.length || 1);

    return {
      enrolledCourses: dashboardInfo,
      overallProgress: Math.round(overallProgress),
      totalCompletedLessons: dashboardInfo.reduce(
        (acc, curr) => acc + curr.completedLessons,
        0,
      ),
    };
  }
}

module.exports = UserProgressService;
