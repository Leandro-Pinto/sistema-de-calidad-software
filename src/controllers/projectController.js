const projectService = require('../services/projectService');

async function createProject(req, res, next) {
  try {
    const project = await projectService.createProject(req.body);
    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
}

async function getProjects(req, res, next) {
  try {
    const projects = await projectService.getAllProjects();
    res.json(projects);
  } catch (error) {
    next(error);
  }
}

async function updateProject(req, res, next) {
  try {
    const { id } = req.params;
    const updated = await projectService.updateProject(id, req.body);
    if (!updated) {
      return res.status(404).json({ message: 'Proyecto no encontrado' });
    }
    res.json(updated);
  } catch (error) {
    next(error);
  }
}

async function deleteProject(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = await projectService.deleteProject(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Proyecto no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createProject,
  getProjects,
  updateProject,
  deleteProject,
};
