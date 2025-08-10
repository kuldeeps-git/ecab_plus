//importing pathhandler
const pathHandler = require("../../pathHandler");

//importing model of user we created
const User = require(pathHandler.userModelPath);

//importing services that  we created
const services = require(pathHandler.servicesPath);

//importing controllers that we created
const controller = require(pathHandler.controllerPath);

//creating router
const express = require("express");
const route = new express.Router();
const url = require("url");
const getAllUsersData = require("../middleware/getAllUsersMiddleware");
const sortMiddleware = require("../middleware/sortMiddleware");

const fileSaverMiddleware = require(pathHandler.fileSaverMiddlewarePath);
const searchAndPaginate = require(pathHandler.searchAndPaginateMiddlewarePath);



/**
 *  @description Root Route
 *  @method GET /
 */

// route.get('/', services.homeRoutes);



// API

route.post('/api/users', fileSaverMiddleware('userProfile', 'User', pathHandler.usersImagePath), controller.create);
route.delete('/api/users/:id', controller.delete);
route.patch('/api/users/:id', fileSaverMiddleware('userProfile', 'User', pathHandler.usersImagePath), controller.update);
route.get('/api/users', controller.find);
// route.post('/api/users/:id', fileSaver, controller.update);

route.post('/api/users/delete', controller.deleteMany);
// route.post('/api/users/paginate',controller.paginate)
route.post('/api/users/paginate', controller.paginate)
route.post('/api/users/search', controller.search);
route.post('/api/users/sort', controller.sort);

module.exports = route;












// //adduser get method

// router.get("/adduser", function (req, res) {
//   return res.status(405).send("GET METOD NOT ALLOWED FOR DATA QUERY");
// });

// //adduser post method
// router.post("/adduser", fileSaver, async (req, res) => {
//   req.body.userProfile = req.file.filename;

//   const user = new User(req.body);
//   console.log(user);
//   try {
//     await user.save();
//     res.status(201).send(user);
//   } catch (error) {
//     res.status(400).send(error);
//   }
// });

// //reading user data list

// router.get("/readusers", async (req, res) => {
//   try {
//     const users = await User.find({});
//     // req.users
//     //   .populate({ options: { limit: parseInt(req.query.limit) } })
//     //   .exexPopulate();
//     res.send(users);
//   } catch (error) {
//     res.status(500).send(error);
//   }
// });

// //reading user by id

// router.get("/readuser/:id", async (req, res) => {
//   const _id = req.params.id;
//   try {
//     const user = await User.findById(_id);

//     if (!user) {
//       return res.status(404).send("USER NOT FOUND");
//     }

//     res.send(user);
//   } catch (e) {
//     res.status(500).send(e);
//   }
// });

// //update user
// router.patch("/updateuser/:id", async (req, res) => {
//   const _id = req.params.id;

//   const updates = Object.keys(req.body);
//   const allowedUpdates = [
//     "userName",
//     "userEmail",
//     "userPhone",
//     "userProfilePictureURL",
//   ];

//   const isUpdatable = updates.every((update) =>
//     allowedUpdates.includes(update)
//   );

//   if (!isUpdatable) {
//     return res.status(404).send(" NOT UPDATABLE PARAMETER");
//   }
//   try {
//     const user = await User.findByIdAndUpdate(_id, req.body, {
//       new: true,
//       runValidators: true,
//     });
//     if (!user) {
//       return res.status(404).send("USER NOT FOUND");
//     }

//     res.send(user);
//   } catch (e) {
//     res.status(500).send(e);
//   }
// });

// //delete user

// router.delete("/deleteuser/:id", async (req, res) => {
//   const _id = req.params.id;

//   try {
//     const user = await User.findByIdAndDelete(_id);
//     if (!user) {
//       return res.status(404).send("USER NOT FOUND");
//     }
//     res.send(user);
//   } catch (e) {
//     res.status(500).send(e);
//   }
// });

// //reading userProfile by

// router.get(`/readuser/:id/userProfile`, async (req, res) => {
//   const _id = req.params.id;
//   try {
//     const user = await User.findById(_id);

//     if (!user || !user.userProfile) {
//       return res.status(404).send("USER NOT FOUND");
//     }
//     res.set("Content-Type", "image/jpg");
//     res.send(user.userProfile);
//   } catch (e) {
//     res.status(500).send(e);
//   }
// });

// module.exports = router;