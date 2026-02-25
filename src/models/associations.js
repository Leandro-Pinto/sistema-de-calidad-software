const Project = require('./Project');
const Defect = require('./Defect');
const TestCase = require('./TestCase');

// Relaciones
Project.hasMany(Defect, {
  foreignKey: 'projectId',
  as: 'defects',
});

Defect.belongsTo(Project, {
  foreignKey: 'projectId',
  as: 'project',
});

Project.hasMany(TestCase, {
  foreignKey: 'projectId',
  as: 'testCases',
});

TestCase.belongsTo(Project, {
  foreignKey: 'projectId',
  as: 'project',
});

module.exports = {
  Project,
  Defect,
  TestCase,
};
