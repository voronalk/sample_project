const { UserProgress } = require('../../db/models');

module.exports = async function verifyLessonAvailability(req, res, next) {
  const { courseId, lessonIndex } = req.params;
  const userId = res.locals.user.id;

  const progress = await UserProgress.findOne({
    where: {
      userId,
      courseId,
    },
  });

  if (!progress) {
    return res.status(403).json({ message: 'You are not the owner of this course' });
  }

  if (progress.currentLessonIndex < lessonIndex) {
    return res.status(403).json({ message: 'You are not allowed to access this lesson' });
  }

  next();
};
