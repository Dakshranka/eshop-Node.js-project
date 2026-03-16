const express = require('express');
const router = express.Router();

const {
	getAllProducts,
	getProductById,
	getProductsByCategory,
	createProduct,
} = require('../controllers/product.controller');
const {authenticate} = require('../../middleware/auth');

router
	.route('/')
	.get(authenticate, getAllProducts)
	.post(authenticate, createProduct);

router
	.route('/category/:categoryName')
	.get(getProductsByCategory);

router
	.route('/:id')
	.get(getProductById);

module.exports = router;
