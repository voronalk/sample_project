'use strict';

const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Question extends Model {
    static associate({ Lesson, Answer }) {
      this.belongsTo(Lesson, { foreignKey: 'lessonId', as: 'lesson' });
      this.hasMany(Answer, { foreignKey: 'questionId', as: 'answers' });
    }
  }
  Question.init(
    {
      lessonId: DataTypes.INTEGER,
      text: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: 'Question',
    },
  );
  return Question;
};
