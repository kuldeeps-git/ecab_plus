"use strict";

//importing pathhandler
var pathHandler = require("../../pathHandler");

var fileSaver = require(pathHandler.fileSaverPath); //importing model of user we created


var User = require(pathHandler.userModelPath); //importing model of user we created

var _require = require('express-validator'),
    body = _require.body,
    validationResult = _require.validationResult; // exports.validate = (method) => {
//     switch (method) {
//         case 'add-user': {
//             return [
//                 // body('add-user', 'userName empty').notEmpty().escape(),
//                 body('userEmail', 'Invalid email').exists().isEmail(),
//                 // body('userPhone').optional().isInt(),
//             ]
//         }
//     }
// }
// .isIN([0,1000000000])
// Validation rules


var createValidationRules = [body('userName').notEmpty().withMessage('Name is required'), body('userEmail').isEmail().withMessage('Invalid email address') // Add more validation rules as needed
]; // create and save new user

exports.create = function _callee(req, res) {
  var errors, user, savedUser;
  return regeneratorRuntime.async(function _callee$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          // console.log(req.body);
          errors = validationResult(req);

          if (errors.isEmpty()) {
            _context.next = 3;
            break;
          }

          return _context.abrupt("return", res.status(400).json({
            errors: errors.array()
          }));

        case 3:
          if (req.body) {
            _context.next = 5;
            break;
          }

          return _context.abrupt("return", res.status(400).send({
            message: "Content cannot be empty!"
          }));

        case 5:
          _context.prev = 5;
          user = new User(req.body);
          _context.next = 9;
          return regeneratorRuntime.awrap(user.save());

        case 9:
          savedUser = _context.sent;
          console.log(savedUser);
          res.send(savedUser);
          _context.next = 18;
          break;

        case 14:
          _context.prev = 14;
          _context.t0 = _context["catch"](5);
          console.log(_context.t0); // console.log(err.errors);
          // if (err.name === 'ValidationError') {
          //     const requiredError = {};
          //     // Iterate over the error object properties
          //     for (let key in err.errors) {
          //       // Extract the error message for each property
          //       requiredError[key] = err.errors[key].message;
          //     }
          //     console.log('Required errors:', requiredError);
          //                     return res.status(400).json({
          //         errors: requiredError
          //     });
          //   }
          // else if (err.code === 11000) {
          //     // Duplicate key error
          //     const duplicateField = Object.keys(err.keyValue)[0];
          //     const errorMessage = `Duplicate key error: ${duplicateField} already exists.`;
          //     return res.status(400).send({
          //         message: errorMessage
          //     });
          // }

          res.status(500).send({
            message: _context.t0.errors || "Some error occurred while creating a create operation"
          });

        case 18:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[5, 14]]);
}; // exports.create = (req, res) => {
//     const errors = validationResult(req); // Finds the validation errors in this request and wraps them in an object with handy functions
//     if (!errors.isEmpty()) {
//         return res.status(400).json({
//             errors: errors.array()
//         });
//     }
//     // validate request
//     if (!req.body) {
//         res.status(400).send({
//             message: "Content can not be emtpy!"
//         });
//         return;
//     }
//     // new user
//     const user = new User(req.body)
//     // console.log(user);
//     // save user in the database
//     user
//         .save(user)
//         .then(data => {
//             res.send(data)
//             //    console.log(data);
//         })
//         .catch(err => {
//             res.status(500).send({
//                 message: err.message || "Some error occurred while creating a create operation"
//             });
//         });
// }
// retrieve and return all users/ retrive and return a single user


exports.find = function (req, res) {
  if (req.query.id) {
    var id = req.query.id;
    User.findById(id).then(function (data) {
      if (!data) {
        res.status(404).send({
          message: "Not found user with id " + id
        });
      } else {
        res.send(data);
      }
    })["catch"](function (err) {
      res.status(500).send({
        message: "Erro retrieving user with id " + id
      });
    });
  } else {
    User.find().then(function (user) {
      res.send(user);
    })["catch"](function (err) {
      res.status(500).send({
        message: err.message || "Error Occurred while retriving user information"
      });
    });
  }
}; // Update a new idetified user by user id


exports.update = function (req, res) {
  if (!req.body) {
    return res.status(400).send({
      message: "Data to update can not be empty"
    });
  }

  console.log(req.body);
  var id = req.params.id; // const updates = Object.keys(req.body);
  // const allowedUpdates = [
  //     "userName",
  //     "userEmail",
  //     "userPhone",
  //     "userProfile",
  // ];
  // const isUpdatable = updates.every((update) =>
  //     allowedUpdates.includes(update)
  // );
  // if (!isUpdatable) {
  //     return res.status(404).send("NOT UPDATABLE PARAMETER");
  // }

  User.findByIdAndUpdate(id, req.body, {
    useFindAndModify: false,
    "new": true,
    runValidators: true
  }).then(function (updatedUser) {
    if (!updatedUser) {
      res.status(404).send({
        message: "Cannot update user with ID ".concat(id, ". Maybe user not found!")
      });
    } else {
      res.send(updatedUser); // console.log(updatedUser);
    }
  })["catch"](function (err) {
    res.status(500).send({
      message: "Error updating user information"
    });
  });
}; // Delete a user with specified user id in the request


exports["delete"] = function (req, res) {
  var id = req.params.id;
  User.findByIdAndDelete(id).then(function (data) {
    if (!data) {
      res.status(404).send({
        message: "Cannot Delete with id ".concat(id, ". Maybe id is wrong")
      });
    } else {
      res.send({
        message: "User was deleted successfully!"
      });
    }
  })["catch"](function (err) {
    res.status(500).send({
      message: "Could not delete User with id=" + id
    });
  });
}; // Delete a user with specified user id in the request


exports.deleteMany = function (req, res) {
  var userIds = req.body.userIds;
  User.deleteMany({
    _id: {
      $in: userIds
    }
  }).then(function (data) {
    if (data.deletedCount === 0) {
      res.status(404).send({
        message: "No users were found with the provided IDs"
      });
    } else {
      res.send({
        message: "Users were deleted successfully!"
      });
    }
  })["catch"](function (err) {
    res.status(500).send({
      message: "An error occurred while deleting users"
    });
  });
};

exports.search = function (req, res) {
  var searchQuery = req.body.term; // Perform the text search query in MongoDB using a text index

  User.find({
    $or: [{
      userName: {
        $regex: searchQuery,
        $options: 'i'
      }
    }, // Case-insensitive match for name
    {
      userEmail: {
        $regex: searchQuery,
        $options: 'i'
      }
    }, // Case-insensitive match for email
    {
      userPhone: {
        $regex: searchQuery,
        $options: 'i'
      }
    } // Case-insensitive match for phone
    ]
  }).exec().then(function (results) {
    // const userIds = results.map(user => ({_id:user._id}));
    // console.log(({userIds}));
    // console.log(results);
    res.json(results); // Return the array of userId values as JSON
  })["catch"](function (error) {
    console.error(error);
    res.status(500).json({
      error: 'An error occurred during the search'
    });
  });
};

exports.paginate = function _callee2(req, res) {
  var page, limit, length, startIndex, endIndex, userIDs, totalCount, usersSubset, totalPages, recordsFiltered;
  return regeneratorRuntime.async(function _callee2$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          try {
            // console.log(req.userIDs);
            // console.log("All USers Coiunt=" + req.allUsersCount);
            page = parseInt(req.body.pageNumber); // Current page number

            limit = parseInt(req.body.pageSize); // Number of users per page

            length = parseInt(req.body.length); // Calculate the start and end indices based on the page and limit

            startIndex = parseInt(req.body.start);
            endIndex = startIndex + length;
            console.log("startIndex=", startIndex);
            console.log("endIndex=", endIndex);
            console.log("pageNo=", page);
            console.log("limit=", limit); //   const term = req.term;
            //   console.log(term);
            // console.log(req.userIDs);
            // Retrieve the user IDs from the response of the other API

            userIDs = req.body.userIDs; // Get the total count of matching users

            totalCount = userIDs.length; // console.log(userIDs);
            // Extract the subset of users based on the calculated indices

            usersSubset = userIDs.slice(startIndex, endIndex);
            totalPages = totalCount / limit;
            recordsFiltered = usersSubset.length;
            console.log(usersSubset); // // Perform the database query using pagination and the retrieved user IDs
            // const users = await User.find({
            //         _id: {
            //             $in: userIDs
            //         }
            //     })
            //     .skip((page - 1) * limit)
            //     .limit(limit);
            // Return the paginated users as JSON
            //   console.log(users);

            res.json({
              recordsTotal: req.allUsersCount,
              recordsFiltered: totalCount,
              data: usersSubset // totalUsers: userIDs.length,
              // currentPage: page,
              // totalPages: Math.ceil(userIDs.length / limit),

            });
          } catch (error) {
            console.error(error);
            res.status(500).json({
              error: 'An error occurred while paginating users.'
            });
          }

        case 1:
        case "end":
          return _context2.stop();
      }
    }
  });
};

exports.sort = function _callee3(req, res) {
  var userIDs, users;
  return regeneratorRuntime.async(function _callee3$(_context3) {
    while (1) {
      switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          // console.log("req body of sort api=" + JSON.stringify(req.body.sortCriteria));
          sortCriteriaObj = req.body.sortCriteria;
          console.log(sortCriteriaObj);

          if (sortCriteriaObj.column === 0 && sortCriteriaObj.dir === 'asc') {
            sortCriteriaObj = {
              userName: 1
            };
          } else if (sortCriteriaObj.column === 0 && sortCriteriaObj.dir === 'desc') {
            sortCriteriaObj = {
              userName: -1
            };
          } else if (sortCriteriaObj.column === 1 && sortCriteriaObj.dir === 'asc') {
            sortCriteriaObj = {
              userEmail: 1
            };
          } else if (sortCriteriaObj.column === 1 && sortCriteriaObj.dir === 'desc') {
            sortCriteriaObj = {
              userEmail: -1
            };
          } else if (sortCriteriaObj.column === 2 && sortCriteriaObj.dir === 'asc') {
            sortCriteriaObj = {
              userName: 1
            };
          } else if (sortCriteriaObj.column === 2 && sortCriteriaObj.dir === 'desc') {
            sortCriteriaObj = {
              userName: -1
            };
          }

          console.log(sortCriteriaObj); // const filed = 'userName'
          // const direction = 1;
          // sortCriteria = {
          //     filed,
          //     direction
          // }
          // if (req.body.sortCriteria.column==0) {
          // }
          // Retrieve the user IDs from the previous API output

          userIDs = req.body.userIDs; // Use the retrieved user IDs to find the users and sort them

          _context3.next = 8;
          return regeneratorRuntime.awrap(User.find({
            _id: {
              $in: userIDs
            }
          }).sort(sortCriteriaObj));

        case 8:
          users = _context3.sent;
          // Replace "fieldName" with the actual field you want to sort by
          res.json(users);
          _context3.next = 16;
          break;

        case 12:
          _context3.prev = 12;
          _context3.t0 = _context3["catch"](0);
          console.error(_context3.t0);
          res.status(500).json({
            error: 'An error occurred while sorting users.'
          });

        case 16:
        case "end":
          return _context3.stop();
      }
    }
  }, null, null, [[0, 12]]);
}; //     try {
//   
//         // const {
//         //     column,
//         //     dir
//         // } = req.body.sortCriteria;
//         // // Create the sorting criteria for MongoDB
//         // const sortCriteria = {};
//         // sortCriteria[column] = dir === 'asc' ? 1 : -1;
//         // console.log(sortCriteria);
//         const result =  await User.find().sort({
//                 'userName': 1
//             })
//             .then(users => {
//                 console.log(users);
//                 // res.send(users)
//             })
//         // const sortedResults= await User.find().sort({'0':1}).skip(90)
//         // console.log(sortedResults);
//         //Perform the sorting operation in MongoDB
//         // const sortedResults = await User.find({
//         //     _id: {
//         //         $in: req.body.userIDs
//         //     }
//         // }).sort(sortCriteria).exec();
//         // console.log("rsponse at sort api end ", sortedResults);
//         // res.json(sortedResults);
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({
//             error: 'An error occurred while sorting users.',
//         });
//     }
// };
// exports.paginate = async (req, res) => {
//     try {
//         console.log(req.body);
//         // const page = parseInt(req.body.page) || 1; // Current page number
//         // const limit = parseInt(req.body.limit) || 5; // Number of users per page
//         const page = parseInt(req.body.pageNumber) || 1; // Current page number
//         const limit = parseInt(req.body.pageSize) || 5; // Number of users per page
//         //   const term = req.term;
//         //   console.log(term);
//         // Retrieve the user IDs from the response of the other API
//         const userIDs = req.userIDs;
//         // Get the total count of matching users
//         const totalCount = userIDs.length;
//         // Perform the database query using pagination and the retrieved user IDs
//         const users = await User.find({
//                 _id: {
//                     $in: userIDs
//                 }
//             })
//             .skip((page - 1) * limit)
//             .limit(limit);
//         // Return the paginated users as JSON
//         //   console.log(users);
//         res.json({
//             users,
//             totalUsers: totalCount,
//             currentPage: page,
//             totalPages: Math.ceil(totalCount / limit),
//         });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({
//             error: 'An error occurred while paginating users.',
//         });
//     }
// };