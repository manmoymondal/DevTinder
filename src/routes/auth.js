import express from "express";
import validateSignupData from '../utlis/validation.js';
import bcrypt from 'bcrypt';
import User from '../models/user.js';


const authRouter = express.Router();


/*-----------SignUP API------------*/

authRouter.post("/signup",async(req,res)=>{
  //valiadate the signup data
  try{
    validateSignupData(req);
  }catch(err){
    return res.status(400).send(err.message);
  }

  

  //Encrypt the passwrod before saving it to the database(you can use bcryptjs or any other library fro this purpose)
   const {firstName, lastName, email, password}=req.body;

   
   const passwordHash = await bcrypt.hash(password,10); // 10 is the numbner of salt rounds fro the hashing algorithm. It determines how many times the hashing algorthim will be applied to the password. A higher number of salt rounds increases the security of the hashed password but also increases the time it takes to hash the password. 10 is a commnly used value that provides a goood balance between security and perforance.
   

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