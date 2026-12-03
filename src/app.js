import express from 'express';
import connectDB from './conifg/database.js';
import User from './models/user.js'

const app = express();   // Create an instance of the Express application
const port = 3000;


app.post("/signup",async(req,res)=>{
  // Creating a new instance of the User model
  // Use lowercase 'user' for the instance
    const user =  new User({
      firstName:"manmoy1",
       lastName:"mondal",
       email:"manm23oy@example.com",
       password:"password123",
       age:25,
        gender:"male"
  });
  
  try{
  await user.save();
  res.send("User added succesfully");
  }catch(err){
    console.error("Error saving user:", err);
    res.status(500).send("Error saving user");
  }
})


connectDB()
 .then(() => {
    console.log("Connected to MongoDB");
      app.listen(port, () => {
      console.log(`DevTinder listening on port ${port}`);
});
 })
 .catch((err)=>{
    console.log("Error connecting to MongoDB:", err);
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