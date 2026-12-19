import "dotenv/config";
import express from 'express';
import connectDB from './conifg/database.js';
import cookieParser from 'cookie-parser';
import 'dotenv/config';


const app = express();   // Create an instance of the Express application


// Middleware so we can parse JSON bodies into js objects for every request 
app.use(express.json());
// Middleware to parse cookies from incoming requests
app.use(cookieParser());


import authRouter from  './routes/auth.js';
import profileRouter  from './routes/profile.js';
import requestRouter from './routes/connectionRequest.js';
import userRouter  from './routes/user.js';

app.get("/", (req, res) => {
  res.send("Home page");
});

app.use("/", authRouter);
app.use("/profile", profileRouter);
app.use("/request", requestRouter);
app.use("/user", userRouter);

app.use((req,res)=>{
  res.status(404).json({message: "Route not found"});
})

connectDB()
   .then(()=>{
    console.log("Database connection established....");
    app.listen(process.env.PORT ,()=>{
      console.log(`Server is successfully listening on port ${process.env.PORT}`);
    });
   })
   .catch((err)=>{
    console.error("Database cannot be connected");
   });



























/*
import {adminAuth} from './middleware/auth.js';

app.use('/user', adminAuth);


// This will only handle GET requets top the /user route 
app.get ('/user', (req,res)=>{
  res.send ({firstName: "Manmoy", lastName:"Mondal"});
})


app.post ('/user', (req,res)=>{
  //save the data to teh datbase
  res.send ("Data saved succesfully!");
})


// play with routes handler 

app.use("/profile",

  [(req,res,next)=>{
  //res.send("this is the 1st profile page");
  next();
},
(req,res)=>{
  res.send("this is the 2nd profile page");
}]


)

// Define a route for the root url (Request handler)
// this is will respond to all GET requests to the / 
app.use('/', (req, res) => {
  res.send('Hello from DevTinder!');
});
*/