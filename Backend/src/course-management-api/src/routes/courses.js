const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');
const { validateCourse } = require('../middleware/validation');
const auth = require('../middleware/auth');

// Route to get all courses
router.get('/', courseController.getAllCourses);

// Route to get a specific course by ID
router.get('/:id', courseController.getCourseById);

// Route to create a new course
router.post('/', auth, validateCourse, courseController.createCourse);

// Route to update an existing course
router.put('/:id', auth, validateCourse, courseController.updateCourse);

// Route to delete a course
router.delete('/:id', auth, courseController.deleteCourse);

module.exports = router;