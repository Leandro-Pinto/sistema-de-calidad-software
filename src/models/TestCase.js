const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const TestCase = sequelize.define(
  'TestCase',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    expectedResult: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    actualResult: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('No ejecutado', 'Aprobado', 'Fallido'),
      defaultValue: 'No ejecutado',
    },
    executedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    tableName: 'test_cases',
    timestamps: false,
  }
);

module.exports = TestCase;
