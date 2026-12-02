import express from 'express';

const app = express();   // Create an instance of the Express application
const port = 3000;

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


app.listen(port, () => {
  console.log(`DevTinder listening on port ${port}`);
});