const router = require('express').Router();

//get books
router.get('/', (req, res) => {
    console.log('Fetching all books');
    res.send('Here is the list of books!');
});

//post books
router.post('/', (req, res) => {
    console.log('Book Data:', req.body);
    res.send('Book has been added!');
});

module.exports = router;