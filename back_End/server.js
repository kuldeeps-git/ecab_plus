  const pathHandler = require("./pathHandler"); // importing paths
  const debug = require("debug")('backend:server'); //import debugger module
  require("dotenv").config({ //importing credentials
    path: "./config.env"
  });
  var chalk = require("chalk"); //console css import
  const PORT = process.env.PORT || 3000;


  const watcher = require(pathHandler.watcherPath); //putting chokidar for file system opretaions


  const express = require("express"); //Initialize express app
  const app = express();
  app.use(express.json());

  const cors = require('cors'); // Enable CORS middleware for cross origin sharing
  const corsOptions = {
    origin: 'http://localhost:4200', //  frontend's URL
    credentials: true, // Allow cookies and other credentials to be sent
  };
  app.use(cors(corsOptions));

  const session = require('express-session'); //create session
  app.use(
    session({
      secret: process.env.AUTH_SECRET_KEY, // Replace with your session secret
      resave: false,
      saveUninitialized: false,
      cookie: {
        secure: false,
        httpOnly: false,
        sameSite: 'none',
        maxAge: 60 * 60 * 1000, // 1 hour in milliseconds
      },
    })
  );





  // const morgan = require('morgan');     // --------------------------LOGGING------------------
  // app.use(morgan('tiny'));    // log requests

  const cookieParser = require('cookie-parser');
  app.use(cookieParser());


  const databaseConnection = require(pathHandler.databaseConnectionPath); //  database connection


  const bodyParser = require("body-parser"); // For parsing application/x-www-form-urlencoded and json
  app.use(
    bodyParser.urlencoded({
      extended: true,
    })
  );



  const authenticationMiddleware = require(pathHandler.authenticationMiddlewarePath)



  app.use('/api', authenticationMiddleware)

  // validator midddleware
  // app.use(expressValidator())
  // app.use((err, req, res, next) => {
  //   if (err instanceof validationResult) {
  //     return res.status(400).json({ errors: err.array() });
  //   }
  //   next(err);
  // });
  // app.use(
  //     body().notEmpty().withMessage('Invalid request format'),
  //   body().isEmail().withMessage('Invalid email address'),
  //   // Add more validation rules as needed
  // );

  // set viewengine
  app.set("view engine", "ejs");
  app.set("views", pathHandler.viewPath);
  //importing validator
  const expressValidator = require('express-validator');
  // load assets

  app.use(express.static(pathHandler.staticPath));
  // app.use('/css', express.static((pathHandler.cssPath)))
  // app.use('/img', express.static((pathHandler.imgPath)))

  // app.use      ('/js', express.static((pathHandler.jsPath)))

  //import router and use it
  const adminRouter = require(pathHandler.adminRoutesPath)
  const userRouter = require(pathHandler.userRoutesPath);
  const apiRouter = require(pathHandler.apiRoutesPath);
  const loginRouter = require(pathHandler.loginRoutesPath);
  const cityRouter = require(pathHandler.cityRoutesPath);
  const countryRouter = require(pathHandler.countryRoutesPath);
  const driverRouter = require(pathHandler.driverRoutesPath);
  const emailRouter = require(pathHandler.emailRoutesPath);
  const historyRouter = require(pathHandler.historyRoutesPath);
  const menuRouter = require(pathHandler.menuRoutesPath);
  const notificationRouter = require(pathHandler.notificationRoutesPath);
  const paymentRouter = require(pathHandler.paymentRoutesPath);
  const rideRouter = require(pathHandler.rideRoutesPath);
  const settingsRouter = require(pathHandler.settingsRoutesPath);
  const sessionRouter = require(pathHandler.sessionRoutesPath);
  const smsRouter = require(pathHandler.smsRoutesPath);
  const socketRouter = require(pathHandler.socketRoutesPath);
  const vehiclePricingRouter = require(pathHandler.vehiclePricingRoutesPath);
  const vehicleTypeRouter = require(pathHandler.vehicleTypeRoutesPath);

  // Add routes to the app
  // app.use(apiRouter);
  // app.use(authRouter);
  app.use(adminRouter)
  app.use(cityRouter);
  app.use(countryRouter);
  app.use(driverRouter);
  app.use(loginRouter);
  app.use(sessionRouter);
  // app.use(emailRouter);
  // app.use(historyRouter);
  // app.use(menuRouter);
  // app.use(notificationRouter);
  // app.use(paymentRouter);
  // app.use(pricingRouter);
  // app.use(rideRouter);
  // app.use(settingsRouter);
  // app.use(smsRouter);
  // app.use(socketRouter);
  app.use(userRouter);
  app.use(vehiclePricingRouter);
  app.use(vehicleTypeRouter);


  app.use((err, req, res, next) => {
    res.status(400).json({
      error: err.message
    });
  });
  const server = app.listen(PORT, () => {
    debug('listening on port')
    console.log(chalk.inverse.yellow(`Server is running on`) + " " + chalk.inverse.blue(`http://localhost:${PORT}`))
  });

  // file:///D:/elluminati%20Sync/Tasks/3_CRUD/assets/img/avt.jpg


  //  extra code

  // //mustache view engine
  // const mustacheExpress = require("mustache-express");
  // app.set("view engine", "mustache");
  // app.engine("html", mustacheExpress());
  // app.set("view engine", "html");
  // app.set("views", pathHandler.viewPath);