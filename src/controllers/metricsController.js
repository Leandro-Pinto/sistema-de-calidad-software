const metricsService = require('../services/metricsService');

async function getMetricsByProject(req, res, next) {
  try {
    const { projectId } = req.params;
    const metrics = await metricsService.calculateMetricsByProject(projectId);
    res.json(metrics);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getMetricsByProject,
};
