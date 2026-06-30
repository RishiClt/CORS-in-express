//creating a middleware and learning more about cors middleware , figuring out what it is and how it works

const express = require("express");
const cors = require('cors');
const app = express();



//enabling cors for all routes
app.use(cors());
app.use(express.json());


app.post("/sum", function(req , res){
    const num1 = parseInt(req.body.num1);
    const num2 = parseInt(req.body.num2);

    res.status(200).json({
        sum : num1+num2
    })
})



app.listen(3000,()=>{
    console.log("Application  is listening on port 3000");
})