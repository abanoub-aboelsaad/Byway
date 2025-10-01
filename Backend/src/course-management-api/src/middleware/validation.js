const { body, validationResult } = require('express-validator');

const validateCourse = [
    body('name').notEmpty().withMessage('Course name is required'),
    body('description').notEmpty().withMessage('Course description is required'),
    body('price').isNumeric().withMessage('Price must be a number'),
    body('category').notEmpty().withMessage('Category is required'),
];

const validateInstructor = [
    body('name').notEmpty().withMessage('Instructor name is required'),
    body('jobTitle').notEmpty().withMessage('Job title is required'),
    body('email').isEmail().withMessage('Valid email is required'),
];

const validateUserRegistration = [
    body('username').notEmpty().withMessage('Username is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
];

const validateUserLogin = [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
];

const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

module.exports = {
    validateCourse,
    validateInstructor,
    validateUserRegistration,
    validateUserLogin,
    validate,
};