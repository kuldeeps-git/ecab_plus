// Middleware for search and pagination
const searchAndPaginate = async (req, res, next) => {
    try {

        const term = req.body.searchTerm;
       
        // Make the API request to search users based on the term
        const response = await fetch("http://localhost:3000/api/users/search", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                term
            })
        });

        if (!response.ok) {
            throw new Error('Failed to fetch users');
        }

        // const responseData = await response.json();
        // const userIDs = responseData.map(user => user._id);


        const userIDs = await response.json();


        // Add the userIDs to the request object
        req.body.userIDs = userIDs;
        // console.log("data ata search and paginate",req.body.userIDs);
        next();
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'An error occurred while searching users.'
        });
    }
};

module.exports = searchAndPaginate;