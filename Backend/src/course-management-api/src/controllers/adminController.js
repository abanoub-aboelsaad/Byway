module.exports = {
    getDashboardStats: async (req, res) => {
        try {
            // Logic to fetch statistics for courses, categories, and instructors
            const stats = {
                totalCourses: await Course.countDocuments(),
                totalInstructors: await Instructor.countDocuments(),
                totalCategories: await Category.countDocuments(),
                totalSubscriptions: await Order.countDocuments({ createdAt: { $gte: new Date(new Date().setDate(new Date().getDate() - new Date().getDate())) } })
            };
            res.status(200).json(stats);
        } catch (error) {
            res.status(500).json({ message: "Error fetching dashboard statistics", error });
        }
    },

    createInstructor: async (req, res) => {
        try {
            const instructor = new Instructor(req.body);
            await instructor.save();
            res.status(201).json(instructor);
        } catch (error) {
            res.status(400).json({ message: "Error creating instructor", error });
        }
    },

    updateInstructor: async (req, res) => {
        try {
            const instructor = await Instructor.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (!instructor) return res.status(404).json({ message: "Instructor not found" });
            res.status(200).json(instructor);
        } catch (error) {
            res.status(400).json({ message: "Error updating instructor", error });
        }
    },

    deleteInstructor: async (req, res) => {
        try {
            const instructor = await Instructor.findById(req.params.id);
            if (!instructor) return res.status(404).json({ message: "Instructor not found" });
            await instructor.remove();
            res.status(204).send();
        } catch (error) {
            res.status(400).json({ message: "Error deleting instructor", error });
        }
    },

    getInstructors: async (req, res) => {
        try {
            const instructors = await Instructor.find().skip(req.query.skip).limit(req.query.limit);
            res.status(200).json(instructors);
        } catch (error) {
            res.status(500).json({ message: "Error fetching instructors", error });
        }
    },

    createCourse: async (req, res) => {
        try {
            const course = new Course(req.body);
            await course.save();
            res.status(201).json(course);
        } catch (error) {
            res.status(400).json({ message: "Error creating course", error });
        }
    },

    updateCourse: async (req, res) => {
        try {
            const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (!course) return res.status(404).json({ message: "Course not found" });
            res.status(200).json(course);
        } catch (error) {
            res.status(400).json({ message: "Error updating course", error });
        }
    },

    deleteCourse: async (req, res) => {
        try {
            const course = await Course.findById(req.params.id);
            if (!course) return res.status(404).json({ message: "Course not found" });
            await course.remove();
            res.status(204).send();
        } catch (error) {
            res.status(400).json({ message: "Error deleting course", error });
        }
    },

    getCourses: async (req, res) => {
        try {
            const courses = await Course.find().skip(req.query.skip).limit(req.query.limit);
            res.status(200).json(courses);
        } catch (error) {
            res.status(500).json({ message: "Error fetching courses", error });
        }
    }
};