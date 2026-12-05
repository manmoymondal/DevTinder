import express from "express";
import userAuth from '../middleware/auth.js';

const profileRouter = express.Router();

/*-----------Profile API------------*/

profileRouter.get("/profile",userAuth,async(req,res)=>{
  try{
  const user = req.user;
  res.send(user);
  }catch(err){
    res.status(400).send("Error fetching profile:"+ err.message);
  }
})


export default profileRouter;