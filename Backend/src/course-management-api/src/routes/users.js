const express = require('express');
const { browseCourses, addToCart, viewCart, checkout, register, login } = require('../controllers/userController');
const { validateRegistration, validateLogin } = require('../middleware/validation');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// User registration
router.post('/register', validateRegistration, register);

// User login
router.post('/login', validateLogin, login);

// Browse courses
router.get('/courses', browseCourses);

// Add course to cart
router.post('/cart', authenticate, addToCart);

// View cart
router.get('/cart', authenticate, viewCart);

// Checkout
router.post('/checkout', authenticate, checkout);

module.exports = router;