require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const usersRouter = require('./routes/users');
const cardsRouter = require('./routes/cards');
const { createUser, login } = require('./controllers/users');
const auth = require('./middlewares/auth');
const errorHandler = require('./middlewares/error-handler');
const { validateSignup, validateSignin } = require('./middlewares/validation');
const { requestLogger, errorLogger } = require('./middlewares/logger');

const { PORT = 3000 } = process.env;

const { MONGO_USER, MONGO_PASSWORD, NODE_ENV } = process.env;

if (Boolean(MONGO_USER) !== Boolean(MONGO_PASSWORD)) {
  throw new Error('MONGO_USER y MONGO_PASSWORD deben configurarse juntos');
}
if (NODE_ENV === 'production' && (!MONGO_USER || !MONGO_PASSWORD)) {
  throw new Error('Faltan credenciales de MongoDB para produccion');
}

const mongoOptions = MONGO_USER && MONGO_PASSWORD
  ? { user: MONGO_USER, pass: MONGO_PASSWORD, authSource: 'aroundb' }
  : {};

mongoose.connect('mongodb://127.0.0.1:27017/aroundb', mongoOptions)
  .then(() => console.log('MongoDB conectado correctamente'))
  .catch((error) => {
    console.error('Error al conectar con MongoDB:', error.message);
    process.exit(1);
  });

const app = express();

app.use(requestLogger);

app.use(cors());

app.use(express.json());

if (process.env.NODE_ENV !== 'production') {
  app.get('/crash-test', () => {
    setTimeout(() => {
      throw new Error('El servidor va a caer');
    }, 0);
  });
}

app.post('/signin', validateSignin, login);
app.post('/signup', validateSignup, createUser);

app.use('/users', auth, usersRouter);
app.use('/cards', auth, cardsRouter);

app.use((req, res, next) => {
  const error = new Error('Recurso solicitado no encontrado');
  error.statusCode = 404;
  next(error);
});

app.use(errorLogger);

app.use(errorHandler);

app.listen(PORT, '127.0.0.1', () => {
  console.log(`App listening at port ${PORT}`);
});
