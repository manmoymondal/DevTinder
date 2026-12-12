import express from "express";
import validateSignupData from '../utils/validation.js';
import bcrypt from 'bcrypt';
import User from '../models/user.js';
import sendEmail from "../utils/sendEmail.js";


const authRouter = express.Router();


/*-----------SignUP API------------*/

authRouter.post("/signup", async (req, res) => {
  // validate the signup data
  try {
    validateSignupData(req);
  } catch (err) {
    return res.status(400).send(err.message);
  }

  const { firstName, lastName, email, password } = req.body;

  // encrypt the password before saving it
  const passwordHash = await bcrypt.hash(password, 10);

  const user = new User({ firstName, lastName, email, password: passwordHash });

  try {
    await user.save();
  } catch (err) {
    console.error("Error saving user:", err);
    return res.status(500).send("Error saving user");
  }

  // send the welcome email; a failure here must not break signup
  try {
    await sendEmail(
      user.email,
      "Welcome to MergeMates!",
      `<h2>Hi ${user.firstName}, welcome aboard 👋</h2>
       <p>Complete your profile and start connecting with developers.</p>`
    );
  } catch (err) {
    console.error("Welcome email failed:", err.message);
  }

  res.send("User added successfully");
});
  
/*-----------Login API------------*/

authRouter.post("/login",async(req,res)=>{
  try{
    const {email,password} = req.body;

    //First check if the user with the provided email even exists in the database or not.
    const user = await User.findOne({email});
    if(!user){
      throw new Error("Invalid Credentials");
    };
    

    // Now if and only if  email exits in the database then check the password provided by the user with the password stored in the database fro that particular user. if the password does not match then throw an error otherwise send a succes message to the user that login is successful.
    const isPasswordMatch = await user.validatePassword(password);
    
    if(!isPasswordMatch){
      throw new Error("Invalid Credentials");
    }
    else{
      // Create a JWT token

      const token = await user.getJWT();

      //  Add the token to cookie --> Send the cookie to the user in  the response header --> User will store the cookie in the browser and send it back to the server with every subsequent request --> Server will verify the token in the cookie to authenticate the user.
      res.cookie("token", token,{expires: new Date(Date.now() + 24 * 60 *60 *1000)});


      //console.log(res.getHeaders());
      res.send("Login successful!!!");
    }
  }catch(err){
    res.status(400).send("Error logging in:" + err.message);
  }
});

/*-------------LogOut API------------*/

authRouter.post("/logout",async(req,res)=>{
    res.cookie("token",null,{expires: new Date(Date.now())});
    res.send("Logout Successful!!!");

    //You can do a lot of more cleanup opetaion in logout in production level
});



export default authRouter;