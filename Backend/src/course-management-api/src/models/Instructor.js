class Instructor {
    constructor(name, jobTitle, bio, courses = []) {
        this.name = name;
        this.jobTitle = jobTitle;
        this.bio = bio;
        this.courses = courses;
    }

    addCourse(course) {
        this.courses.push(course);
    }

    removeCourse(courseId) {
        this.courses = this.courses.filter(course => course.id !== courseId);
    }

    updateBio(newBio) {
        this.bio = newBio;
    }

    getDetails() {
        return {
            name: this.name,
            jobTitle: this.jobTitle,
            bio: this.bio,
            courses: this.courses
        };
    }
}

module.exports = Instructor;