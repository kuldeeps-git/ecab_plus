// Middleware to fetch all users data
const getAllUsersData = async (req, res, next) => {

    try {

        const response = await fetch("http://localhost:3000/api/users");
        if (!response.ok) {
            throw new Error('Failed to fetch users data');
        }
        const usersData = await response.json();

        req.allUsersCount = usersData.length; // Attach the users data to the request object

        next();
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'An error occurred while fetching users data.'
        });
    }
};

module.exports = getAllUsersData;