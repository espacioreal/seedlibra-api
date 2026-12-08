import logger from '../config/logger.js';

export const notFound = (req, res, next) => {
  const error = new Error(`Ruta no encontrada: ${req.method} ${req.originalUrl}`);
  error.status = 404;
  next(error);
};

export const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  logger.error(`${status} - ${err.message} - ${req.originalUrl} - ${req.method}`);

  res.status(status).json({
    ok: false,
    message: err.message || 'Error interno del servidor',
  });
};