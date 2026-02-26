'use strict';

const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class UserProgress extends Model {
    static associate({ Course, User }) {
      this.belongsTo(Course, { foreignKey: 'courseId', as: 'course' });
      this.belongsTo(User, { foreignKey: 'userId', as: 'user' });
    }
  }
  UserProgress.init(
    {
      courseId: DataTypes.INTEGER,
      userId: DataTypes.INTEGER,
      currentLessonIndex: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: 'UserProgress',
    },
  );
  return UserProgress;
};
