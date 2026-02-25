const { Project } = require('../models/associations');

async function createProject(data) {
  return Project.create(data);
}

async function getAllProjects() {
  return Project.findAll({ order: [['createdAt', 'DESC']] });
}

async function getProjectById(id) {
  return Project.findByPk(id);
}

async function updateProject(id, data) {
  const project = await Project.findByPk(id);
  if (!project) return null;
  await project.update(data);
  return project;
}

async function deleteProject(id) {
  const project = await Project.findByPk(id);
  if (!project) return null;
  await project.destroy();
  return true;
}

module.exports = {
  createProject,
  getAllProjects,
  getProjectById,
  updateProject,
  deleteProject,
};
