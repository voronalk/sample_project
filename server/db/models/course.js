'use strict';

const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Course extends Model {
    static associate({ Lesson, UserProgress }) {
      this.hasMany(Lesson, { foreignKey: 'courseId', as: 'lessons' });
      this.hasMany(UserProgress, { foreignKey: 'courseId', as: 'progresses' });
    }
  }
  Course.init(
    {
      title: DataTypes.STRING,
      description: DataTypes.TEXT,
      thumbnail: DataTypes.STRING,
      duration: DataTypes.STRING,
      level: DataTypes.ENUM('Beginner', 'Intermediate', 'Advanced'),
    },
    {
      sequelize,
      modelName: 'Course',
    },
  );
  return Course;
};
