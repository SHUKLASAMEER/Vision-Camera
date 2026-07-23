const dashboardService = require('../services/dashboard.service')

function getDashboardData(activityLimit) {
  return {
    stats: dashboardService.getStats(),
    activities: dashboardService.getActivities(activityLimit),
  }
}

module.exports = { getDashboardData }
