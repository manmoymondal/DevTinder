import express from "express";
import userAuth from '../middleware/auth.js';
import  { validateEditProfileData }  from '../utlis/validation.js';
const profileRouter = express.Router();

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


export default profileRouter;