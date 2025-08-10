//importing pathhandler
const pathHandler = require("../../pathHandler");

const fileSaver = require(pathHandler.fileSaverMiddlewarePath);

//importing model of vehicle we created
const Country = require(pathHandler.countryModelPath);

const {
    sendErrorResponse,
    sendSuccessResponse
} = require(pathHandler.utilsPath);


// create and save Country 
exports.create =
    async (req, res) => {

        console.log(req.body);


        if (!req.body) {
            sendErrorResponse(res, "Content cannot be empty!")
        }
        try {
            const country = new Country(req.body);
            const savedCountry = await country.save();
            console.log(savedCountry);
            res.send(savedCountry);
        } catch (err) {
            console.log(err);
            res.status(500).send({
                message: err.errors || "Some error occurred while creating a create operation"
            });
        }

    };

// Retrieve and return all Countries

exports.find = async (req, res) => {

    try {

        const id = req.query.id;

        let query;
        if (id) {
            query = Country.findById(id);
        } else {
            query = Country.find();
        }

        const data = await query;

        if (!data) {
            return sendErrorResponse(res, "Country not found");
        }


        res.send(data);
    } catch (err) {
        return sendErrorResponse(res, err.errors || "Some error occurred while retrieving Country information");
    }
};

//find country information
exports.search = async (req, res) => {
    try {

        const searchQuery = req.body.term;

        // Perform the text search query in MongoDB using a text index
        const results = await Country.find({

            countryName: {
                $regex: searchQuery,
                $options: 'i'
            }


        }).exec();

        res.json(results); // Return the array of matching users as JSON
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'An error occurred during the search'
        });
    }
};