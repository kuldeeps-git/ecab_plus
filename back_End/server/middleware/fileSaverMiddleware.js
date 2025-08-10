const pathHandler = require("../../pathHandler");
//Configuration for Multer
const multer = require("multer");




const fileSaver = (fieldName, modelName, imgLocation) => (req, res, next) => {
  // console.log(imgLocation);
  // console.log(pathHandler.vehicleImagePath);
  // Configuration for Multer storage

  const Storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, imgLocation);
    },
    filename: (req, file, cb) => {
      const ext = file.mimetype.split("/")[1];
      let fileName = `${file.fieldname}-${Date.now()}.${ext}`

      cb(null, fileName);

    },
  });

  // Multer Filter

  const fileFilter = (req, file, cb) => {

    const allowedMimeTypes = ["image/png", "image/jpeg", "image/jpg"];

    if (allowedMimeTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(null, false);
      return cb(new Error("Only .png, .jpg and .jpeg format allowed!"));
    }

  };

  // Configuration for Multer
  const upload = multer({
    storage: Storage,
    limits: {
      fileSize: 2 * 1000 * 1000,
    }, //2mb max limit
    fileFilter: fileFilter,
  }).single(fieldName);





  upload(req, res, async function (err) {
    console.log(req.body.vehicleImage);
    if (err instanceof multer.MulterError) {
      if (err.code == 'LIMIT_FILE_SIZE') {
        err.message = 'File Size is too large. Allowed file size is 2MB';
        err.success = false;
      }
      return res.json({
        errorMessage: err.message,
        success: err.success
      });

    } else if (err) {

      return res.status(500).json({
        error: err.message
      });
      // File was uploaded successfully

    } else {
      // if (!req.file) {


      // if (req.method !== 'PATCH') {
      // req.body[fieldName] = `${fieldName}.jpg`;
      // }
      // else {
      // }
      // req.body[fieldName] = `${[fieldName]}.jpg`;
      // } 
      if (req.file) {
        req.body[fieldName] = req.file.filename;
        req.modelName = modelName; // Store the model name in the request object
      }
      next();
    }
  });
};





module.exports = fileSaver;


// router.get("/getFiles", async (req, res) => {
//   try {
//     const files = await File.find();
//     res.status(200).json({
//       status: "success",
//       files,
//     });
//   } catch (error) {
//     res.json({
//       status: "Fail",
//       error,
//     });
//   }
// });

// router.get("/getFiles", async (req, res) => {
//   try {
//     const files = await File.find();
//     res.status(200).json({
//       status: "success",
//       files,
//     });
//   } catch (error) {
//     res.json({
//       status: "Fail",
//       error,
//     });
//   }
// });



// router.post("/uploadProfile", upload.single("profile"), async (req, res) => {
//   try {
//     // const user = new User(req.body);
//     console.log(req.file.filename);
//     // user.body.userProfile : req.file.filename,
//     // });

//     res.status(200).json({
//       status: "success",
//       message: "File created successfully!!",
//     });
// } catch (error) {
//     res.json({
//       error
//     });
//   }
// });