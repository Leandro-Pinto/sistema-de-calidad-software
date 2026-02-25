const defectService = require('../services/defectService');

async function createDefect(req, res, next) {
  try {
    const defect = await defectService.createDefect(req.body);
    res.status(201).json(defect);
  } catch (error) {
    next(error);
  }
}

async function getDefects(req, res, next) {
  try {
    const { severity, status, projectId } = req.query;
    const defects = await defectService.listDefects({
      severity,
      status,
      projectId,
    });
    res.json(defects);
  } catch (error) {
    next(error);
  }
}

async function getDefectById(req, res, next) {
  try {
    const { id } = req.params;
    const defect = await defectService.getDefectById(id);
    if (!defect) {
      return res.status(404).json({ message: 'Defecto no encontrado' });
    }
    res.json(defect);
  } catch (error) {
    next(error);
  }
}

async function updateDefect(req, res, next) {
  try {
    const { id } = req.params;
    const updated = await defectService.updateDefect(id, req.body);
    if (!updated) {
      return res.status(404).json({ message: 'Defecto no encontrado' });
    }
    res.json(updated);
  } catch (error) {
    next(error);
  }
}

async function deleteDefect(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = await defectService.deleteDefect(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Defecto no encontrado' });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createDefect,
  getDefects,
  getDefectById,
  updateDefect,
  deleteDefect,
};
