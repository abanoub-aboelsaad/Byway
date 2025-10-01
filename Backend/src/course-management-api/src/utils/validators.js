function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

function validatePassword(password) {
    return password.length >= 6; // Minimum length of 6 characters
}

function validateCourseData(course) {
    const { name, description, price, category } = course;
    if (!name || !description || !price || !category) {
        return false; // All fields are required
    }
    if (typeof price !== 'number' || price <= 0) {
        return false; // Price must be a positive number
    }
    return true;
}

function validateInstructorData(instructor) {
    const { name, jobTitle } = instructor;
    if (!name || !jobTitle) {
        return false; // All fields are required
    }
    return true;
}

module.exports = {
    validateEmail,
    validatePassword,
    validateCourseData,
    validateInstructorData,
};