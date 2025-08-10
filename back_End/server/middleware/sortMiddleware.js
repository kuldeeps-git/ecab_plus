const sortUsers = async (req, res, next) => {
    try {
        // console.log("datat att sort middleware entry ",req.body.userIDs);


        const {
            draw,
            columns,
            order
        } = req.body;

        // Extract the sorting parameters
        const sortColumnIndex = order[0].column;
        const sortColumnDirection = order[0].dir;
        const sortColumn = columns[sortColumnIndex].data;

        // Create the sorting criteria for the API
        const sortCriteria = {
            column: sortColumnIndex,
            dir: sortColumnDirection,
        };


        // Make the API request to sort the users
        const response = await fetch("http://localhost:3000/api/users/sort", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                sortCriteria,
                userIDs: req.body.userIDs
            })
        });


        if (!response.ok) {
            throw new Error('Failed to sort users');
        }

        // Get the sorted results from the API response
        const sortedResults = await response.json();
  

        // Update the searchResults with the sorted results
        req.body.userIDs = sortedResults;

        next();
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'An error occurred while sorting users.',
        });
    }
};

module.exports = sortUsers;