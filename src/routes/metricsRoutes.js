const express = require('express');
const metricsController = require('../controllers/metricsController');

const router = express.Router();

router.get('/:projectId', metricsController.getMetricsByProject);

module.exports = router;
