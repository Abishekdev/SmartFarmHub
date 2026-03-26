const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.get('/dashboard', authMiddleware, adminMiddleware, adminController.getDashboard);
router.get('/activity', authMiddleware, adminMiddleware, adminController.getRecentActivity);
router.get('/users', authMiddleware, adminMiddleware, adminController.getAllUsers);
router.get('/products', authMiddleware, adminMiddleware, adminController.getAllProducts);
router.delete('/products/:id', authMiddleware, adminMiddleware, adminController.removeProduct);
router.delete('/users/:id', authMiddleware, adminMiddleware, adminController.removeUser);
router.get('/stats', authMiddleware, adminMiddleware, adminController.getSystemStats);

module.exports = router;
