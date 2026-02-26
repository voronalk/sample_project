'use strict';

const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Lesson extends Model {
    static associate({ Course, Question, UserProgress }) {
      this.belongsTo(Course, { foreignKey: 'courseId', as: 'course' });
      this.hasOne(Question, { foreignKey: 'lessonId', as: 'question' });
      // Add association for eager loading in LessonsService
      this.hasMany(UserProgress, { foreignKey: 'courseId', sourceKey: 'courseId', as: 'userProgresses' });
    }
  }
  Lesson.init(
    {
      title: DataTypes.STRING,
      content: DataTypes.TEXT,
      courseId: DataTypes.INTEGER,
      orderIndex: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: 'Lesson',
    },
  );
  return Lesson;
};
