const dashboardPresenter = require('../presenters/dashboard.presenter')
const { toDashboardResponse } = require('../views/dashboard.view')
const { success } = require('../utils/responseHelper')
const asyncHandler = require('../utils/asyncHandler')

const MAX_ACTIVITIES = 200

const getDashboard = asyncHandler(async (req, res) => {
  const activityLimit = Math.min(Math.max(Number(req.query.activityLimit) || 10, 1), MAX_ACTIVITIES)
  const data = await dashboardPresenter.getDashboardData(activityLimit)
  return success(res, { message: 'Dashboard data fetched.', data: toDashboardResponse(data) })
})

module.exports = { getDashboard }
