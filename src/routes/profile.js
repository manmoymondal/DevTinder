import express from "express";
import userAuth from '../middleware/auth.js';
import  { validateEditProfileData }  from '../utlis/validation.js';
const profileRouter = express.Router();
import validator from 'validator';
import bcrypt from 'bcrypt';

/*-----------Profile API- View------------*/

profileRouter.get("/view",userAuth,async(req,res)=>{
  try{
  const user = req.user;
  res.send(user);
  }catch(err){
    res.status(400).send("Error fetching profile:"+ err.message);
  }
})


/*-----------Profile API- Edit------------*/

profileRouter.patch("/edit",userAuth,async(req,res)=>{
  try{
    if(!validateEditProfileData(req)){
      throw new Error("Invalid Edit Request");
    }

    const loggedInUser = req.user;
   

    Object.keys(req.body).forEach((key)=>(loggedInUser[key] = req.body[key]));
    
    await loggedInUser.save();

     res.json({message: `${loggedInUser.firstName}, your profile updated successfully `, data: loggedInUser});

  }catch(err){
    res.status(400).send("Error:"+err.message);
  }

})


/*-----------Profile API- Password Edit------------*/

profileRouter.patch("/password",userAuth,async(req, res)=>{
  try{
    const {currentPassword , newPassword} = req.body;

    if(!currentPassword || !newPassword){
      throw new Error("currentPassword and newPassword both are required.");
    }

    if (typeof currentPassword !== "string" || typeof newPassword !== "string") {
       throw new Error("Passwords must be strings.");
    }

    if(currentPassword === newPassword){
      throw new Error("current password and new password cannot be same");
    }

    const user = req.user;

    //verify old password
     const isPasswordValid = await user.validatePassword(currentPassword);
     if(!isPasswordValid){
      throw new Error("Current password is not valid."); 
     }
     

     // validate new password strength
     if(!validator.isStrongPassword(newPassword)){
      throw new Error("new password is not strong enough");
     }

     //hash and save
     user.password = await bcrypt.hash(newPassword,10);
     await user.save();

     // Clear the cookie and force re-login
     res.clearCookie("token");

     res.send("Password updated successfully! Please log in again.");;

    }catch(err){
    res.status(400).send("Error:"+err.message);
  }

});



export default profileRouter;