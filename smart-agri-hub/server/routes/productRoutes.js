const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { authMiddleware } = require('../middleware/auth');

router.post('/', authMiddleware, productController.createProduct);
router.get('/nearby', productController.getNearbyProducts);
router.get('/search', productController.searchProducts);
router.get('/seller/my-products', authMiddleware, productController.getSellerProducts);
router.get('/:id', productController.getProductById);
router.put('/:id', authMiddleware, productController.updateProduct);
router.delete('/:id', authMiddleware, productController.deleteProduct);
router.post('/:id/review', authMiddleware, productController.addReview);

module.exports = router;
