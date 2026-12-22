const express = require('express');

const app = express();

//Get orders
app.get('/orders',(req,res)=>{
    res.send("Here is the list of all orders.");
});

// POST /orders 
app.post('/orders',(req,res)=>{
    res.send("A new order has been created.");
});

//get users
app.get('/users',(req,res)=>{
    res.send("Here is the list of all users.");
});

//post users
app.post('/users',(req,res)=>{
    res.send("A new user has been added.");
});

//start the server
const server = app.listen(3001, () => {
    console.log(`Server is up and running at http://localhost:${server.address().port} Ready to handle requests.`); 
});