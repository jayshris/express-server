const express = require('express');

const app = express();

// GET /products
app.get('/products', (req, res) => {
    res.send('Here is the list of all products.');
});

// POST /products
app.post('/products', (req, res) => {
    res.send('A new product has been added.');
});

// GET /categories
app.get('/categories', (req, res) => {
    res.send('Here is the list of all categories.');
});

// POST /categories
app.post('/categories', (req, res) => {
    res.send('A new category has been created.');
});

// Wildcard route - Handle undefined routes
app.use((req, res) => {
    res.status(404).send('<h1>404 - Page Not Found</h1>');
});

//start the server
const server = app.listen(4000, () => {
    console.log(`Server is up and running at http://localhost:${server.address().port}`);
});