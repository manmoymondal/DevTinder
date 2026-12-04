import express from 'express';
import connectDB from './conifg/database.js';
import User from './models/user.js';
import validateSignupData from './utlis/validation.js';
import bcrypt from 'bcrypt';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';
import userAuth from './middleware/auth.js';

const app = express();   // Create an instance of the Express application
const port = 3000;

// Middleware so we can parse JSON bodies into js objects for every request 
app.use(express.json());
// Middleware to parse cookies from incoming requests
app.use(cookieParser());



/*-----------SignUP API------------*/

app.post("/signup",async(req,res)=>{
  //valiadate the signup data
  try{
    validateSignupData(req);
  }catch(err){
    return res.status(400).send(err.message);
  }

  //Encrypt the passwrod before saving it to the database(you can use bcryptjs or any other library fro this purpose)
   const {firstName, lastName, email, password}=req.body;
   
   const passwordHash = await bcrypt.hash(password,10); // 10 is the numbner of salt rounds fro the hashing algorithm. It determines how many times the hashing algorthim will be applied to the password. A higher number of salt rounds increases the security of the hashed password but also increases the time it takes to hash the password. 10 is a commnly used value that provides a goood balance between security and perforance.
   console.log(passwordHash);


  // Creating a new instance of the User model(Use lowercase 'user' for the instance)
    const user =  new User({firstName,lastName,email,password:passwordHash});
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
 
/*-----------Login API------------*/

app.post("/login",async(req,res)=>{
  try{
    const {email,password} = req.body;

    //First check if the user with the provided email even exists in the database or not.
    const user = await User.findOne({email});
    if(!user){
      throw new Error("Invalid Credentials");
    }

    // Now if and only if  email exits in the database then check the password provided by the user with the password stored in the database fro that particular user. if the password does not match then throw an error otherwise send a succes message to the user that login is successful.
    const isPasswordMatch = await bcrypt.compare(password,user.password);
    if(!isPasswordMatch){
      throw new Error("Invalid Credentials");
    }
    else{
      // Create a JWT token

      const token = jwt.sign({ _id: user._id }, "DEV@Tinder$790", { expiresIn: '1d' });

      //  Add the token to cookie --> Send the cookie to the user in  the response header --> User will store the cookie in the browser and send it back to the server with every subsequent request --> Server will verify the token in the cookie to authenticate the user.
      res.cookie("token", token,{expires: new Date(Date.now() + 24 * 60 *60 *1000)});


      console.log(res.getHeaders());
      res.send("Login successful!!!");
    }
  }catch(err){
    res.status(400).send("Error logging in:" + err.message);
  }
});


/*-----------Profile API------------*/

app.get("/profile",userAuth,async(req,res)=>{
  try{
  const user = req.user;
  res.send(user);
  }catch(err){
    res.status(400).send("Error fetching profile:"+ err.message);
  }
})



/*-----Feed API- GET /feed- get all the users from the database-----*/

app.get("/feed", async (req,res)=>{
  try{
    const users = await User.find({});      // if you want to filter by any particlaur field the pass that field in this {} like if you wbnat to find by emailID then just write {emailID: "example@example.com"}
    res.send(users);

  }catch(err){
    res.status(400).send("something goes wrong");
  }
});

/*------Delete data of the users------*/

app.delete("/user",async(req,res)=>{
  const userID = req.body.userID;    // this name userID in (req.body.userID) will be same as you will set up in your body of request ; if the names mismatch then this console.log(userID) will guve undefined .
  try{
    console.log(userID);
    const user = await User.findByIdAndDelete(userID);
    res.send("User deleted successfully");
  }catch(err){
    res.status(400).send("something goes wrong");
  }
});

/*------Update data of users-------*/

app.patch("/user/:userID",async(req,res)=>{
  const userID = req.params?.userID;
  const data = req.body;
  try{
    const ALLOWED_UPDATES = ["photoUrl","about","gender","age","skills"];
    const isUpdateAllowed = Object.keys(data).every((key)=> ALLOWED_UPDATES.includes(key));

    if(!isUpdateAllowed){
      return res.status(400).send("Invalid update fields");
    }

    const user = await User.findByIdAndUpdate(userID, data,{ returnDocument: 'before' ,runValidators: true});
    console.log(user);
    res.send("Update Successful...!!!");
  }catch(err){
    res.status(400).send("upadte fail"+ err.message);
  }
})

/*---------------Send Connection Requests--------------*/

app.post("/sendConnectionRequest", userAuth, async(req,res)=>{
  const user = req.user;

  res.send(user.firstName + " sent the request ");

})

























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