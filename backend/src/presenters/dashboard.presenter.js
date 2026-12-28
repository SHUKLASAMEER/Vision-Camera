const dashboardService = require('../services/dashboard.service')

async function getDashboardData(activityLimit) {
  const [stats, activities] = await Promise.all([
    dashboardService.getStats(),
    dashboardService.getActivities(activityLimit),
  ])
  return { stats, activities }
}

module.exports = { getDashboardData }
