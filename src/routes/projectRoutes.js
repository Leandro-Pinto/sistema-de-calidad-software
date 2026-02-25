const express = require('express');
const { body } = require('express-validator');
const projectController = require('../controllers/projectController');
const { validateRequest } = require('../middlewares/validationMiddleware');

const router = express.Router();

router.post(
  '/',
  [
    body('name').notEmpty().withMessage('El nombre es obligatorio'),
    body('description').optional().isString(),
    body('status')
      .optional()
      .isIn(['Planeado', 'En progreso', 'En pausa', 'Cerrado'])
      .withMessage('Estado inválido'),
    validateRequest,
  ],
  projectController.createProject
);

router.get('/', projectController.getProjects);

router.put(
  '/:id',
  [
    body('name').optional().isString(),
    body('description').optional().isString(),
    body('status')
      .optional()
      .isIn(['Planeado', 'En progreso', 'En pausa', 'Cerrado'])
      .withMessage('Estado inválido'),
    validateRequest,
  ],
  projectController.updateProject
);

router.delete('/:id', projectController.deleteProject);

module.exports = router;
