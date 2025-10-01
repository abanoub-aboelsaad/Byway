const { DataTypes } = require("sequelize");
const { sequelize } = require("../../infrastructure/database");

const Category = sequelize.define("Category", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.ENUM("Fullstack", "Backend", "Frontend", "UX/UI Design"),
    allowNull: false,
    unique: true,
  },
  image: {
    type: DataTypes.STRING, // Store image path
  },
});

module.exports = Category;
