const express = require('express');
const { body } = require('express-validator');
const testCaseController = require('../controllers/testCaseController');
const { validateRequest } = require('../middlewares/validationMiddleware');

const router = express.Router();

router.post(
  '/',
  [
    body('name').notEmpty().withMessage('El nombre del caso es obligatorio'),
    body('description').optional().isString(),
    body('expectedResult')
      .notEmpty()
      .withMessage('El resultado esperado es obligatorio'),
    body('actualResult').optional().isString(),
    body('status')
      .optional()
      .isIn(['No ejecutado', 'Aprobado', 'Fallido'])
      .withMessage('Estado inválido'),
    body('executedAt').optional().isISO8601(),
    body('projectId')
      .isInt({ min: 1 })
      .withMessage('projectId debe ser un entero válido'),
    validateRequest,
  ],
  testCaseController.createTestCase
);

router.get('/', testCaseController.getTestCases);

router.put(
  '/:id',
  [
    body('actualResult').optional().isString(),
    body('status')
      .optional()
      .isIn(['No ejecutado', 'Aprobado', 'Fallido'])
      .withMessage('Estado inválido'),
    body('executedAt').optional().isISO8601(),
    validateRequest,
  ],
  testCaseController.updateTestCase
);

module.exports = router;
