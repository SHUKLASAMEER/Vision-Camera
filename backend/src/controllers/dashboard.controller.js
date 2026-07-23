const dashboardPresenter = require('../presenters/dashboard.presenter')
const { toDashboardResponse } = require('../views/dashboard.view')
const { success } = require('../utils/responseHelper')
const asyncHandler = require('../utils/asyncHandler')

const getDashboard = asyncHandler(async (req, res) => {
  const activityLimit = Number(req.query.activityLimit) || 10
  const data = dashboardPresenter.getDashboardData(activityLimit)
  return success(res, { message: 'Dashboard data fetched.', data: toDashboardResponse(data) })
})

module.exports = { getDashboard }
