const { isCelebrateError } = require('celebrate');

const SERVER_ERROR = 500;
const BAD_REQUEST = 400;

module.exports = (err, req, res, next) => {
  if (isCelebrateError(err)) {
    return res.status(BAD_REQUEST).send({
      message: 'Datos de solicitud no válidos',
    });
  }

  const { statusCode = SERVER_ERROR, message } = err;

  return res.status(statusCode).send({
    message:
      statusCode === SERVER_ERROR
        ? 'Ha ocurrido un error en el servidor'
        : message,
  });
};
