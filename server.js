import 'dotenv/config';
import express from 'express';
import morgan from 'morgan';
import helmet from 'helmet';
import compression from 'compression';
import methodOverride from 'method-override';
import apiRouter from './routes/routes.js';
import path from 'path';

const app = express();
const port = process.env.PORT || 3000;
const nodeEnv = process.env.NODE_ENV || 'development';

// CONFIGURATION & VIEWS
app.set('view engine', 'ejs');
app.set('views', path.join(import.meta.dirname, 'views'));

// SECURITY & UTILITY MIDDLEWARE
app.use(helmet({ contentSecurityPolicy: false }));
app.use(compression());
app.use(morgan('dev'));
app.use(methodOverride('_method'));

// BODY PARSERS & STATIC FILES
app.use(express.static(path.join(import.meta.dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// EJS LOCALS HELPERS
app.use((req, res, next) => {
  res.locals.req = req;
  res.locals.hasAll = (...keys) => keys.every(key => key in res.locals);
  res.locals.hasAny = (...keys) => keys.some(key => key in res.locals);
  next();
});

  app.use('/', apiRouter);
  app.use('/add', apiRouter);
  app.use('/edit', apiRouter);
  app.use('/delete', apiRouter);


  // 404 ROUTE HANDLER
  app.use((req, res) => {
    res.status(404).render('index', {
      listTitle: "Today",
      listItems: [],
      error: '404 — Page not found'
    });
  });

  // GLOBAL ERROR HANDLER
  app.use((err, req, res, next) => {
    if (nodeEnv === 'development') {
      console.error(err.stack);
    } else {
      console.error(`[Error]: ${err.message}`);
    }

    const statusCode = err.status || err.statusCode || 500;
    const clientMessage = nodeEnv === 'development' ? err.response?.data?.error || err.message : 'Internal Server Error';

    res.status(statusCode).render('index', { data: null, error: `${statusCode} — ${clientMessage}` });
  });

  // SERVER
  app.listen(port, () => {
    console.log(`Server online on port ${port} (${nodeEnv})`);
  });