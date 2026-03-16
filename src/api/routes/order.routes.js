const express = require('express');
const router = express.Router();

const {
	submitOrder,
	getUserOrders,
	getOrderDetails,
} = require('../controllers/order.controller');
const { authenticate } = require('../../middleware/auth');

router
	.route('/')
	.post(authenticate, submitOrder)
	.get(authenticate, getUserOrders);

router
	.route('/:id')
	.get(authenticate, getOrderDetails);

module.exports = router;
