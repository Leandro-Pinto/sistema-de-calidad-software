const testCaseService = require('../services/testCaseService');

async function createTestCase(req, res, next) {
  try {
    const testCase = await testCaseService.createTestCase(req.body);
    res.status(201).json(testCase);
  } catch (error) {
    next(error);
  }
}

async function getTestCases(req, res, next) {
  try {
    const { projectId } = req.query;
    if (!projectId) {
      return res
        .status(400)
        .json({ message: 'projectId es requerido para listar casos de prueba' });
    }
    const testCases = await testCaseService.listTestCasesByProject(projectId);
    res.json(testCases);
  } catch (error) {
    next(error);
  }
}

async function updateTestCase(req, res, next) {
  try {
    const { id } = req.params;
    const updated = await testCaseService.updateTestCase(id, req.body);
    if (!updated) {
      return res.status(404).json({ message: 'Caso de prueba no encontrado' });
    }
    res.json(updated);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createTestCase,
  getTestCases,
  updateTestCase,
};
