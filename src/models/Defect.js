const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Defect = sequelize.define(
  'Defect',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    severity: {
      type: DataTypes.ENUM('Baja', 'Media', 'Alta', 'Crítica'),
      allowNull: false,
    },
    priority: {
      type: DataTypes.ENUM('Baja', 'Media', 'Alta'),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('Abierto', 'En progreso', 'Cerrado'),
      defaultValue: 'Abierto',
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    closedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    assignee: {
      type: DataTypes.STRING(150),
      allowNull: true,
      comment: 'Responsable del defecto',
    },
  },
  {
    tableName: 'defects',
    timestamps: false,
  }
);

module.exports = Defect;
