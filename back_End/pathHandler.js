const path = require("path");

const configPath = "./config.env";


//stattic paths
const staticPath = path.join(__dirname, "/assets");
const cssPath = path.join(__dirname, "/assets/css");
const imgPath = path.join(__dirname, "/assets/img");
const jsPath = path.join(__dirname, "/assets/js");

//images path
const vehicleImagePath = path.join(__dirname, "/assets/img/vehicles");
const usersImagePath = path.join(__dirname, "/assets/img/users");
const driversImagePath = path.join(__dirname, "/assets/img/drivers");


//controller paths
const controllerPath = path.join(__dirname, "server/controller/userController.js");
const apiControllerPath = path.resolve(__dirname, 'server/controller/apiController.js');
const assignControllerPath = path.resolve(__dirname, 'server/controller/assignController.js');
const cityControllerPath = path.resolve(__dirname, 'server/controller/cityController.js');
const countryControllerPath = path.resolve(__dirname, 'server/controller/countryController.js');
const croneControllerPath = path.resolve(__dirname, 'server/controller/croneController.js');
const driverControllerPath = path.resolve(__dirname, 'server/controller/driverController.js');
const emailControllerPath = path.resolve(__dirname, 'server/controller/emailController.js');
const historyControllerPath = path.resolve(__dirname, 'server/controller/historyController.js');
const loginControllerPath = path.resolve(__dirname, 'server/controller/loginController.js');
const logoutControllerPath = path.resolve(__dirname, 'server/controller/logoutController.js');
const notificationControllerPath = path.resolve(__dirname, 'server/controller/notificationController.js');
const paymentControllerPath = path.resolve(__dirname, 'server/controller/paymentController.js');
const pushNotificationControllerPath = path.resolve(__dirname, 'server/controller/pushNotificationController.js');
const requestControllerPath = path.resolve(__dirname, 'server/controller/requestController.js');
const rideControllerPath = path.resolve(__dirname, 'server/controller/rideController.js');
const runningRequestControllerPath = path.resolve(__dirname, 'server/controller/runningRequestController.js');
const sessionControllerPath = path.resolve(__dirname, 'server/controller/sessionController.js');
const settingsControllerPath = path.resolve(__dirname, 'server/controller/settingsController.js');
const smsControllerPath = path.resolve(__dirname, 'server/controller/smsController.js');
const stripeControllerPath = path.resolve(__dirname, 'server/controller/stripeController.js');
const userControllerPath = path.resolve(__dirname, 'server/controller/userController.js');
const vehicleTypeControllerPath = path.resolve(__dirname, 'server/controller/vehicleTypeController.js');
const adminControllerPath = path.resolve(__dirname, 'server/controller/adminController.js');
const vehiclePricingControllerPath = path.resolve(__dirname, 'server/controller/vehiclePricingController.js');

//database paths
const databaseConnectionPath = path.join(
  __dirname,
  "./server/database/databaseConnection"
);

//helper paths
const watcherPath = path.resolve(path.join(__dirname, "server/helpers/watcher.js"));

//middleware paths

const fileSaverMiddlewarePath = path.resolve(path.join(__dirname, "server/middleware/fileSaverMiddleware.js"));
const searchAndPaginateMiddlewarePath = path.resolve(path.join(__dirname, "server/middleware/searchAndPaginateMiddleware.js"));
const authenticationMiddlewarePath = path.resolve(__dirname, 'server/middleware/authenticationMiddleware.js');
const corsMiddlewarePath = path.resolve(__dirname, 'server/middleware/corsMiddleware.js');
const errorHandlingMiddlewarePath = path.resolve(__dirname, 'server/middleware/errorHandlingMiddleware.js');
const getAllUsersMiddlewarePath = path.resolve(__dirname, 'server/middleware/getAllUsersMiddleware.js');
const loggingMiddlewarePath = path.resolve(__dirname, 'server/middleware/loggingMiddleware.js');
const sortMiddlewarePath = path.resolve(__dirname, 'server/middleware/sortMiddleware.js');

//models path
const userModelPath = path.join(__dirname, "server/model/userModel.js");
const adminModelPath = path.resolve(__dirname, 'server/model/adminModel.js');
const apiModelPath = path.resolve(__dirname, 'server/model/apiModel.js');
const assignModelPath = path.resolve(__dirname, 'server/model/assignModel.js');
const cityModelPath = path.resolve(__dirname, 'server/model/cityModel.js');
const countryModelPath = path.resolve(__dirname, 'server/model/countryModel.js');
const croneModelPath = path.resolve(__dirname, 'server/model/croneModel.js');
const driverModelPath = path.resolve(__dirname, 'server/model/driverModel.js');
const emailModelPath = path.resolve(__dirname, 'server/model/emailModel.js');
const historyModelPath = path.resolve(__dirname, 'server/model/historyModel.js');
const loginModelPath = path.resolve(__dirname, 'server/model/loginModel.js');
const logoutModelPath = path.resolve(__dirname, 'server/model/logoutModel.js');
const pushNotificationModelPath = path.resolve(__dirname, 'server/model/pushNotificationModel.js');
const requestModelPath = path.resolve(__dirname, 'server/model/requestModel.js');
const rideModelPath = path.resolve(__dirname, 'server/model/rideModel.js');
const runningRequestModelPath = path.resolve(__dirname, 'server/model/runningRequestModel.js');
const sessionModelPath = path.resolve(__dirname, 'server/model/sessionModel.js');
const settingsModelPath = path.resolve(__dirname, 'server/model/settingsModel.js');
const smsModelPath = path.resolve(__dirname, 'server/model/smsModel.js');
const stripeModelPath = path.resolve(__dirname, 'server/model/stripeModel.js');
const vehicleTypeModelPath = path.resolve(__dirname, 'server/model/vehicleTypeModel.js');
const vehiclePricingModelPath = path.resolve(__dirname, 'server/model/vehiclePricingModel.js');

//routes path
const adminRoutesPath = path.join(__dirname, "./server/routes/adminRoutes.js");
const routePath = path.join(__dirname, "./server/routes/userRoutes.js");
const apiRoutesPath = path.resolve(__dirname, './server/routes/apiRoutes.js');
const loginRoutesPath = path.resolve(__dirname, './server/routes/loginRoutes.js');
const cityRoutesPath = path.resolve(__dirname, './server/routes/cityRoutes.js');
const countryRoutesPath = path.resolve(__dirname, './server/routes/countryRoutes.js');
const driverRoutesPath = path.resolve(__dirname, './server/routes/driverRoutes.js');
const emailRoutesPath = path.resolve(__dirname, './server/routes/emailRoutes.js');
const historyRoutesPath = path.resolve(__dirname, './server/routes/historyRoutes.js');
const menuRoutesPath = path.resolve(__dirname, './server/routes/menuRoutes.js');
const notificationRoutesPath = path.resolve(__dirname, './server/routes/notificationRoutes.js');
const paymentRoutesPath = path.resolve(__dirname, './server/routes/paymentRoutes.js');
const rideRoutesPath = path.resolve(__dirname, './server/routes/rideRoutes.js');
const settingsRoutesPath = path.resolve(__dirname, './server/routes/settingsRoutes.js');
const smsRoutesPath = path.resolve(__dirname, './server/routes/smsRoutes.js');
const socketRoutesPath = path.resolve(__dirname, './server/routes/socketRoutes.js');
const sessionRoutesPath = path.join(__dirname, "./server/routes/sessionRoutes.js");

const userRoutesPath = path.resolve(__dirname, './server/routes/userRoutes.js');
const vehiclePricingRoutesPath = path.resolve(__dirname, './server/routes/vehiclePricingRoutes.js');
const vehicleTypeRoutesPath = path.resolve(__dirname, './server/routes/vehicleTypeRoutes.js');

//extra random access paths

const viewPath = path.join(__dirname, "/views/");
const validatorPath = path.join(__dirname, "server/services/validator.js");
const servicesPath = path.join(__dirname, "server/services/render.js");
const utilsPath = path.join(__dirname, "server/utils/utils.js");
const modelPath = path.join(__dirname, "server/model");
const uploadPath = path.join(__dirname, "/assets/img");

module.exports = {

  // Config
  configPath,

  // Static paths
  staticPath,
  cssPath,
  imgPath,
  jsPath,

  //image paths

  vehicleImagePath,
  usersImagePath,
  driversImagePath,

  // Controller paths
  controllerPath,
  apiControllerPath,
  assignControllerPath,
  cityControllerPath,
  countryControllerPath,
  croneControllerPath,
  driverControllerPath,
  emailControllerPath,
  historyControllerPath,
  loginControllerPath,
  logoutControllerPath,
  notificationControllerPath,
  paymentControllerPath,
  vehiclePricingControllerPath,
  pushNotificationControllerPath,
  requestControllerPath,
  rideControllerPath,
  runningRequestControllerPath,
  sessionControllerPath,
  settingsControllerPath,
  smsControllerPath,
  stripeControllerPath,
  userControllerPath,
  vehicleTypeControllerPath,
  adminControllerPath,

  // Database paths
  databaseConnectionPath,

  // Helper paths
  watcherPath,

  // Middleware paths
  fileSaverMiddlewarePath,
  searchAndPaginateMiddlewarePath,
  authenticationMiddlewarePath,
  corsMiddlewarePath,
  errorHandlingMiddlewarePath,
  getAllUsersMiddlewarePath,
  loggingMiddlewarePath,
  sortMiddlewarePath,

  // Model paths
  userModelPath,
  adminModelPath,
  apiModelPath,
  assignModelPath,
  cityModelPath,
  countryModelPath,
  croneModelPath,
  driverModelPath,
  emailModelPath,
  historyModelPath,
  loginModelPath,
  logoutModelPath,
  vehiclePricingModelPath,
  pushNotificationModelPath,
  requestModelPath,
  rideModelPath,
  runningRequestModelPath,
  sessionModelPath,
  settingsModelPath,
  smsModelPath,
  stripeModelPath,
  vehicleTypeModelPath,

  // Routes paths
  adminRoutesPath,
  routePath,
  apiRoutesPath,
  loginRoutesPath,
  cityRoutesPath,
  countryRoutesPath,
  driverRoutesPath,
  emailRoutesPath,
  historyRoutesPath,
  menuRoutesPath,
  notificationRoutesPath,
  paymentRoutesPath,
  rideRoutesPath,
  settingsRoutesPath,
  smsRoutesPath,
  sessionRoutesPath,
  socketRoutesPath,
  userRoutesPath,
  vehiclePricingRoutesPath,
  vehicleTypeRoutesPath,

  // Extra paths
  viewPath,
  validatorPath,
  servicesPath,
  utilsPath,
  modelPath,
  uploadPath

};