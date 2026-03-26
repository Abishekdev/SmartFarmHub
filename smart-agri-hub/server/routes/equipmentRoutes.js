const express = require('express');
const router = express.Router();
const equipmentController = require('../controllers/equipmentController');
const { authMiddleware } = require('../middleware/auth');

router.post('/', authMiddleware, equipmentController.createEquipment);
router.get('/nearby', equipmentController.getNearbyEquipment);
router.get('/owner/my-equipment', authMiddleware, equipmentController.getOwnerEquipment);
router.get('/:id', equipmentController.getEquipmentById);
router.put('/:id', authMiddleware, equipmentController.updateEquipment);
router.delete('/:id', authMiddleware, equipmentController.deleteEquipment);
router.post('/:equipmentId/book', authMiddleware, equipmentController.bookEquipment);

module.exports = router;
