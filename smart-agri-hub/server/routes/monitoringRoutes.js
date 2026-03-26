const express = require('express');
const router = express.Router();
const monitoringController = require('../controllers/monitoringController');
const { authMiddleware } = require('../middleware/auth');

router.post('/', authMiddleware, monitoringController.createMonitoring);
router.get('/farmer', authMiddleware, monitoringController.getMonitoringByFarmer);
router.get('/report/health', authMiddleware, monitoringController.getHealthReport);
router.get('/:id', monitoringController.getMonitoringById);
router.put('/:id', authMiddleware, monitoringController.updateMonitoring);
router.put('/:id/alert/:alertId', authMiddleware, monitoringController.resolveAlert);

module.exports = router;
