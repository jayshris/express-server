
const express = require('express');

const app = express();

const productsRouter = require('./routes/products');
const categoriesRouter = require('./routes/categories');

// Logging Middleware
const loggingMiddleware = (req, res, next) => {
    console.log(`${req.method} request made to ${req.url}`);
    next();
};

// Register middleware
app.use(loggingMiddleware);
 
app.use('/products', productsRouter);
app.use('/categories', categoriesRouter);

// Start server
app.listen(4000, () => {
    console.log('Server is running on port 4000');
});
