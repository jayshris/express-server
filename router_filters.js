const express = require('express');

const app = express();

const booksRouter = require('./routes/books_router');

app.use(express.json()); // Middleware to parse JSON request bodies

app.use('/books', booksRouter);

//start ther server
const server = app.listen(3001,()=>{
    console.log(`Server is up and running at http://localhost:${server.address().port}`);
});