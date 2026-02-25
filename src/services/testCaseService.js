const { TestCase, Project } = require('../models/associations');

async function createTestCase(data) {
  return TestCase.create(data);
}

async function getTestCaseById(id) {
  return TestCase.findByPk(id, { include: [{ model: Project, as: 'project' }] });
}

async function updateTestCase(id, data) {
  const testCase = await TestCase.findByPk(id);
  if (!testCase) return null;
  await testCase.update(data);
  return testCase;
}

async function listTestCasesByProject(projectId) {
  return TestCase.findAll({
    where: { projectId },
    order: [['id', 'ASC']],
  });
}

module.exports = {
  createTestCase,
  getTestCaseById,
  updateTestCase,
  listTestCasesByProject,
};
