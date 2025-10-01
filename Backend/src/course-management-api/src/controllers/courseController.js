const Course = require("../models/Course");
const { paginateResults } = require("../utils/pagination");

exports.createCourse = async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json({ success: true, course });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCourses = async (req, res) => {
  try {
    const { page, limit, search, sort, category, price, rating } = req.query;
    let query = {};

    // Search functionality
    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    // Category filter
    if (category) {
      query.category = category;
    }

    // Price filter
    if (price) {
      query.price = { $lte: parseFloat(price) };
    }

    // Rating filter
    if (rating) {
      query.rating = { $gte: parseFloat(rating) };
    }

    const courses = await paginateResults(Course, query, page, limit, sort);
    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate("instructor")
      .populate("category");

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // Get similar courses
    const similarCourses = await Course.find({
      category: course.category,
      _id: { $ne: course._id },
    })
      .limit(4)
      .sort("-createdAt");

    res.status(200).json({
      success: true,
      course,
      similarCourses,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
