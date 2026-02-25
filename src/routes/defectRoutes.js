const express = require('express');
const { body } = require('express-validator');
const defectController = require('../controllers/defectController');
const { validateRequest } = require('../middlewares/validationMiddleware');

const router = express.Router();

router.post(
  '/',
  [
    body('title').notEmpty().withMessage('El título es obligatorio'),
    body('description').optional().isString(),
    body('severity')
      .isIn(['Baja', 'Media', 'Alta', 'Crítica'])
      .withMessage('Severidad inválida'),
    body('priority')
      .isIn(['Baja', 'Media', 'Alta'])
      .withMessage('Prioridad inválida'),
    body('status')
      .optional()
      .isIn(['Abierto', 'En progreso', 'Cerrado'])
      .withMessage('Estado inválido'),
    body('projectId')
      .isInt({ min: 1 })
      .withMessage('projectId debe ser un entero válido'),
    body('assignee').optional().isString(),
    validateRequest,
  ],
  defectController.createDefect
);

router.get('/', defectController.getDefects);
router.get('/:id', defectController.getDefectById);

router.put(
  '/:id',
  [
    body('severity')
      .optional()
      .isIn(['Baja', 'Media', 'Alta', 'Crítica'])
      .withMessage('Severidad inválida'),
    body('priority')
      .optional()
      .isIn(['Baja', 'Media', 'Alta'])
      .withMessage('Prioridad inválida'),
    body('status')
      .optional()
      .isIn(['Abierto', 'En progreso', 'Cerrado'])
      .withMessage('Estado inválido'),
    body('assignee').optional().isString(),
    validateRequest,
  ],
  defectController.updateDefect
);

router.delete('/:id', defectController.deleteDefect);

module.exports = router;
