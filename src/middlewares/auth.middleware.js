import jwt from 'jsonwebtoken';

export const verifyToken = (req, res, next) => {
  const token = req.cookies?.token;

  if (!token) {
    const error = new Error('Acceso denegado. No se proporcionó token de sesión.');
    error.status = 401;
    return next(error);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, username, role }
    next();
  } catch (err) {
    const error = new Error('Token inválido o expirado.');
    error.status = 401;
    next(error);
  }
};

export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      const error = new Error('No tienes permisos suficientes para realizar esta acción.');
      error.status = 403;
      return next(error);
    }
    next();
  };
};