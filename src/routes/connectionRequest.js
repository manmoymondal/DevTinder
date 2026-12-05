import express from "express";
import userAuth from '../middleware/auth.js';

const requestRouter = express.Router();


/*---------------Send Connection Requests--------------*/

requestRouter.post("/sendConnectionRequest", userAuth, async(req,res)=>{
  const user = req.user;

  res.send(user.firstName + " sent the request ");

});

export default requestRouter;