const jwt = require('jsonwebtoken');

const { JWT_SECRET } = require('../utils/config');

const FORBIDDEN = 403;
const UNAUTHORIZED = 401;

module.exports = (req, res, next) => {
  const { authorization } = req.headers;

  if (!authorization || !authorization.startsWith('Bearer ')) {
    const error = new Error('Autorización requerida');
    error.statusCode = FORBIDDEN;
    return next(error);
  }

  const token = authorization.replace('Bearer ', '');

  try {
    const payload = jwt.verify(token, JWT_SECRET);

    req.user = payload;
    res.locals.user = payload;

    return next();
  } catch (err) {
    const error = new Error('Token inválido o expirado');
    error.statusCode = UNAUTHORIZED;
    return next(error);
  }
};
