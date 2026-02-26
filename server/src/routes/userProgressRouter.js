const express = require('express');
const UserProgressController = require('../controllers/userProgressController');
// const authMiddleware = require('../middlewares/authMiddleware');

const userProgressRouter = express.Router();

userProgressRouter.get(
  '/dashboard',
  // authMiddleware,
  UserProgressController.getDashboardInfo,
);

module.exports = userProgressRouter;
