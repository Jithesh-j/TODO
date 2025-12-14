///1. import dotenv to store the values.
require("dotenv").config()

/// 2. import express
const express = require('express')

/// 3. Create instance of the express
const app = express()

/// 6. Middleware
app.use(express.json())

/// 5. Express routes (get, post, patch/put, delete)
    //          url,  call back function - [request, response] 2 parameters

/* get */

app.get("/api/v1/resturants", (req,res) =>{
    // request
    console.log("Request Get all Resturants route")

    // response
        // res.send("Response: These are all the resturants")
    // Using JSON
    res.status(200).json({
        status: "success",
        data: {
            resturant: ["mcdownalds","Pista house"]
        }
       
    });
    
});
// Get individual     - :id - represents any value
app.get("/api/v1/resturants/:id", (req, res) =>{
    // request
    console.log(req.params)
    
    // response
    res.status(200).json({
        status: "success",
        data: {
            resturant: ['mcdonalds','chipotle']
        }
    });

});

/* post  - create */
app.post("/api/v1/resturants", (req, res) =>{
    // request
    console.log("Post",req.body); // it is showing the body because of the middle ware

    // response
    res.status(201).json({
        status: "success",
        data: {
            resturant: 'mcdonalds'
        }
    });
});

/* Put */
app.put("/api/v1/resturants/:id", (req, res) =>{
    // request
    console.log("Request: Put")
    console.log(req.params.id)
    console.log(req.body)

    // response
    res.status(200).json({

        status: "success",
        data: {
            resturant: 'chipotle'
        }
    });
});

/* delete */
app.delete("/api/v1/resturants/:id", (req,res)=>{

    // request
    
    // response
    res.status(204).json({
            status: "success"
    });
});

/// 4. listen  
const port = process.env.PORT || 3001
         // port, call back function
app.listen(port, ()=>{
    console.log(`Server listening on port ${port}`)
});

