const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authenticate } = require('../middleware/auth');

// Dashboard statistics
router.get('/dashboard', authenticate, adminController.getDashboardStats);

// Instructor management
router.post('/instructors', authenticate, adminController.addInstructor);
router.get('/instructors', authenticate, adminController.getInstructors);
router.put('/instructors/:id', authenticate, adminController.updateInstructor);
router.delete('/instructors/:id', authenticate, adminController.deleteInstructor);

// Course management
router.post('/courses', authenticate, adminController.addCourse);
router.get('/courses', authenticate, adminController.getCourses);
router.put('/courses/:id', authenticate, adminController.updateCourse);
router.delete('/courses/:id', authenticate, adminController.deleteCourse);

module.exports = router;