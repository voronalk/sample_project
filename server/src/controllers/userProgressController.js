const UserProgressService = require('../services/UserProgressService');

class UserProgressController {
  static async getDashboardInfo(req, res) {
    try {
      const dashboardInfo = await UserProgressService.getDashboardInfo();
      res.json(dashboardInfo);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
}

module.exports = UserProgressController;
