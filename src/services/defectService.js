const { Op } = require('sequelize');
const { Defect, Project } = require('../models/associations');

async function createDefect(data) {
  return Defect.create(data);
}

async function getDefectById(id) {
  return Defect.findByPk(id, { include: [{ model: Project, as: 'project' }] });
}

async function updateDefect(id, data) {
  const defect = await Defect.findByPk(id);
  if (!defect) return null;
  await defect.update(data);
  return defect;
}

async function deleteDefect(id) {
  const defect = await Defect.findByPk(id);
  if (!defect) return null;
  await defect.destroy();
  return true;
}

async function listDefects(filters = {}) {
  const where = {};

  if (filters.severity) {
    where.severity = filters.severity;
  }
  if (filters.status) {
    where.status = filters.status;
  }
  if (filters.projectId) {
    where.projectId = filters.projectId;
  }
  if (filters.createdFrom || filters.createdTo) {
    where.createdAt = {};
    if (filters.createdFrom) {
      where.createdAt[Op.gte] = filters.createdFrom;
    }
    if (filters.createdTo) {
      where.createdAt[Op.lte] = filters.createdTo;
    }
  }

  return Defect.findAll({
    where,
    order: [['createdAt', 'DESC']],
    include: [{ model: Project, as: 'project' }],
  });
}

module.exports = {
  createDefect,
  getDefectById,
  updateDefect,
  deleteDefect,
  listDefects,
};
