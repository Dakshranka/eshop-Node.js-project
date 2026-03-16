const express = require('express');
const router = express.Router();

const { register, login } = require('../controllers/auth.controller');
const { validateLoginRequest } = require('../../middleware/login');

router
    .route('/register')
    .post(register);

router
    .route('/login')
    .post(validateLoginRequest, login);

module.exports = router;
