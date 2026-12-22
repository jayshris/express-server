const express = require('express');

const app = express();

//custom middleware
const guestMiddleware = (req, res, next) => {
    req.user = "Guest";
    next();
};

//appply middleware to welcome routes
app.get('/welcome',guestMiddleware,(req,res)=>{
    res.send(`<h1>Welcome ${req.user}!</h1>`);
});

//start the server 
const server = app.listen(3000, () => {
    console.log(`Server is up and running at http://localhost: ${server.address().port}! Ready to handle requests.`); 
});