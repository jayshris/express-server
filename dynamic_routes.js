const express = require('express');

const app = express();

//dynamic route with route parameter and query parameter
app.get('/welcome/:username',(req,res)=>{
    //get route parameter
    const username = req.params.username;

    //get query parameter
    const role = req.query.role;
    
    //send response
    res.send(`Welcome ${username}, your role is ${role}`);
});

//start the server
const server = app.listen(3002, () => {
    console.log(`Server is up and running at http://localhost:${server.address().port} Ready to handle requests.`); 
});