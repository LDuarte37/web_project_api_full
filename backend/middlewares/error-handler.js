const SERVER_ERROR = 500;

module.exports = (err, req, res, next) => {
  const { statusCode = SERVER_ERROR, message } = err;

  res.status(statusCode).send({
    message:
      statusCode === SERVER_ERROR
        ? 'Ha ocurrido un error en el servidor'
        : message,
  });
};
