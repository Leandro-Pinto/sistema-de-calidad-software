function errorHandler(err, req, res, next) {
  console.error(err);

  const status = err.statusCode || 500;
  const message =
    err.message || 'Ha ocurrido un error interno en el servidor.';

  res.status(status).json({
    message,
  });
}

function notFoundHandler(req, res, next) {
  res.status(404).json({
    message: 'Recurso no encontrado',
  });
}

module.exports = {
  errorHandler,
  notFoundHandler,
};
