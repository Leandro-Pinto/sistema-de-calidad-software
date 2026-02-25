const { Op, fn, col } = require('sequelize');
const { Project, Defect, TestCase } = require('../models/associations');

async function calculateMetricsByProject(projectId) {
  const project = await Project.findByPk(projectId);
  if (!project) {
    const error = new Error('Proyecto no encontrado');
    error.statusCode = 404;
    throw error;
  }

  const [totalDefects, closedDefects, defectsBySeverity, totalTestCases, approvedTests] =
    await Promise.all([
      Defect.count({ where: { projectId } }),
      Defect.count({ where: { projectId, status: 'Cerrado' } }),
      Defect.findAll({
        where: { projectId },
        attributes: ['severity', [fn('COUNT', col('id')), 'count']],
        group: ['severity'],
      }),
      TestCase.count({ where: { projectId } }),
      TestCase.count({ where: { projectId, status: 'Aprobado' } }),
    ]);

  // Tiempo promedio de resolución (en días)
  const resolvedDefects = await Defect.findAll({
    where: {
      projectId,
      status: 'Cerrado',
      closedAt: { [Op.ne]: null },
    },
    attributes: ['createdAt', 'closedAt'],
  });

  let avgResolutionTimeDays = null;
  if (resolvedDefects.length > 0) {
    const totalDays = resolvedDefects.reduce((acc, defect) => {
      const diffMs = defect.closedAt - defect.createdAt;
      const diffDays = diffMs / (1000 * 60 * 60 * 24);
      return acc + diffDays;
    }, 0);
    avgResolutionTimeDays = totalDays / resolvedDefects.length;
  }

  const modulesCount = 1; // simplificación académica
  const defectDensity = modulesCount > 0 ? totalDefects / modulesCount : 0;

  const closedDefectsPercentage =
    totalDefects > 0 ? (closedDefects / totalDefects) * 100 : 0;

  const approvedTestsPercentage =
    totalTestCases > 0 ? (approvedTests / totalTestCases) * 100 : 0;

  const defectsBySeverityMap = {};
  defectsBySeverity.forEach((row) => {
    defectsBySeverityMap[row.severity] = Number(row.get('count'));
  });

  return {
    projectId: project.id,
    projectName: project.name,
    defectDensity,
    closedDefectsPercentage,
    approvedTestsPercentage,
    totalDefects,
    totalTestCases,
    defectsBySeverity: defectsBySeverityMap,
    avgResolutionTimeDays,
  };
}

module.exports = {
  calculateMetricsByProject,
};
