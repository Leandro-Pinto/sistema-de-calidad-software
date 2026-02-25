require('dotenv').config();

const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const { sequelize, testConnection } = require('./config/database');
require('./models/associations');

const projectRoutes = require('./routes/projectRoutes');
const defectRoutes = require('./routes/defectRoutes');
const testRoutes = require('./routes/testRoutes');
const metricsRoutes = require('./routes/metricsRoutes');
const { errorHandler, notFoundHandler } = require('./middlewares/errorMiddleware');

const app = express();

// Middlewares base
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Swagger config
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'SCQS - Sistema de Control de Calidad de Software',
      version: '1.0.0',
      description:
        'API para gestión de proyectos, defectos, casos de prueba y métricas de calidad.',
    },
    servers: [
      {
        url: 'http://localhost:' + (process.env.PORT || 4000),
      },
    ],
  },
  apis: [], // Se podría documentar por anotaciones JSDoc en el futuro
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rutas principales
app.use('/api/projects', projectRoutes);
app.use('/api/defects', defectRoutes);
app.use('/api/tests', testRoutes);
app.use('/api/metrics', metricsRoutes);

// Salud
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 404 y errores
app.use(notFoundHandler);
app.use(errorHandler);

const PORT = process.env.PORT || 4000;

async function start() {
  await testConnection();
  await sequelize.sync();

  app.listen(PORT, () => {
    console.log(`SCQS API escuchando en puerto ${PORT}`);
  });
}

start().catch((err) => {
  console.error('Error al iniciar la aplicación:', err);
});

module.exports = app;
