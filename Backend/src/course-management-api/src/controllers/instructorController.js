const Instructor = require("../models/Instructor");
const { paginateResults } = require("../utils/pagination");

exports.createInstructor = async (req, res) => {
  try {
    const instructor = await Instructor.create(req.body);
    res.status(201).json({ success: true, instructor });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getInstructors = async (req, res) => {
  try {
    const { page, limit, search, jobTitle } = req.query;
    let query = {};

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    if (jobTitle) {
      query.jobTitle = jobTitle;
    }

    const instructors = await paginateResults(Instructor, query, page, limit);
    res.status(200).json(instructors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteInstructor = async (req, res) => {
  try {
    const instructor = await Instructor.findById(req.params.id);

    if (!instructor) {
      return res.status(404).json({ message: "Instructor not found" });
    }

    // Check if instructor has any courses
    const hasNoCourses =
      (await Course.countDocuments({ instructor: instructor._id })) === 0;

    if (!hasNoCourses) {
      return res
        .status(400)
        .json({ message: "Cannot delete instructor with assigned courses" });
    }

    await instructor.remove();
    res
      .status(200)
      .json({ success: true, message: "Instructor deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
