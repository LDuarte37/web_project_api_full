const winston = require('winston');
const expressWinston = require('express-winston');

const requestLogger = expressWinston.logger({
  transports: [
    new winston.transports.File({
      filename: 'request.log',
    }),
  ],
  format: winston.format.json(),
  requestWhitelist: [
    'method',
    'url',
    'originalUrl',
    'httpVersion',
  ],
  responseWhitelist: [
    'statusCode',
  ],
  headerBlacklist: [
    'authorization',
    'cookie',
    'proxy-authorization',
  ],
});

const errorLogger = expressWinston.errorLogger({
  transports: [
    new winston.transports.File({
      filename: 'error.log',
    }),
  ],
  format: winston.format.json(),
  headerBlacklist: [
    'authorization',
    'cookie',
    'proxy-authorization',
  ],
});

module.exports = {
  requestLogger,
  errorLogger,
};
