const axios = require('axios');
const utils = require('../utils/utils.js');


exports.homeRoutes = (req, res) => {


    // Make a post request to /api/users/search
    axios.post('http://localhost:3000/api/users/paginate')
        .then(function (response) {
            const users = response.data.users;
       

            // Generate the pagination links
            // const paginationLinks = generatePaginationLinks(currentPage, totalPages);

            res.render('index', 
            {
                users: users,
        
            }
            );
        })
        .catch(err => {
            res.send(err);
        });
};

exports.add_user = (req, res) => {
    res.send('add_user');

}

exports.update_user = (req, res) => {
    axios.get('http://localhost:3000/api/users', {
            params: {
                id: req.query.id
            }
        })
        .then(function (userdata) {
            res.render("update_user", {
                user: userdata.data
            });

        })
        .catch(err => {
            res.send(err);
        })
}

// function generatePaginationLinks(currentPage, totalPages) {
//     const paginationLinks = [];
  
//     var startPage = Math.max(currentPage - 2, 1);
//     var endPage = Math.min(startPage + 4, totalPages);
  
//     if (startPage !== 1) {
//       paginationLinks.push({ page: 1 });
//       if (startPage > 2) {
//         paginationLinks.push({ disabled: true });
//       }
//     }
  
//     for (var i = startPage; i <= endPage; i++) {
//       var pageItem = { page: i, active: i === currentPage };
//       paginationLinks.push(pageItem);
//     }
  
//     if (endPage !== totalPages) {
//       if (endPage < totalPages - 1) {
//         paginationLinks.push({ disabled: true });
//       }
//       paginationLinks.push({ page: totalPages });
//     }
  
//     return paginationLinks;
//   }