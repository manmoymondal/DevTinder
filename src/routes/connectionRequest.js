import express from "express";
import userAuth from '../middleware/auth.js';
import ConnectionRequest from '../models/connectionRequest.js';
import User from '../models/user.js';


const requestRouter = express.Router();


/*---------------Send Connection Requests--------------*/

requestRouter.post("/send/:status/:touserId", userAuth, async(req,res)=>{
  try{
    const fromUserId = req.user._id;
    const toUserId = req.params.touserId;
    const status = req.params.status;

    

    // The status can be either intersted or ignored nothing else so you have to check that first
    const allowedStatus = ["ignored","interested"];
    if(!allowedStatus.includes(status)){
      return res.status(400).json({message:"Invalid Status type: " + status});
    }
    
    // Also check if the user whom to the loggedin user sending request is even exit in our database
    const toUser = await User.findById(toUserId);
    if(!toUser){
      return res.status(404).send({message:"User not found!"});
    }

    // We can't allow a user to send request to himself 
    
    if(fromUserId.toString()===toUserId.toString()){
      return res.status(400).send("not Valid")};
      

    //Check if there is an exiting connectionRequest and also check if reciver in previous connection request try to send a request to sender in previour request
    const existingConnectionRequest = await ConnectionRequest.findOne({
      $or:[
        {fromUserId,toUserId},
        {fromUserId: toUserId , toUserId: fromUserId},
      ],
    });
    if(existingConnectionRequest){
      return res.status(400).send({message:"Connection Request already exit"});
    }

    const connectionRequest = new ConnectionRequest({fromUserId,toUserId,status});

    const data = await connectionRequest.save();

    res.json({
      message: req.user.firstName +"is" + status + "in" + toUser.firstName,
      data
    });

  }catch(err){
    res.status(400).send("ERROR: "+ err.message);
  }
});


/*-------------Review Connection Request--------------*/

requestRouter.post("/review/:status/:requestId",userAuth,async(req,res)=>{
  try{
    const loggedInUser = req.user;
    const { status, requestId} = req.params;
    
    // Validate the  status in API body (security)
    const allowedStatus = ["accepted","rejected"];
    if(!allowedStatus.includes(status)){
      return res.status(400).json({message:"Invalid Status type: " + status});
    }
    
    // Valiadte the request by ID + addressed to me + still interested
    const connectionRequest = await ConnectionRequest.findOne({
      _id: requestId,
      toUserId: loggedInUser._id,
      status: "interested"
    });
    if(!connectionRequest){
      return res.status(404).json({message:"Connection Request not found !"});
    }
     
    // update the status in DB
    connectionRequest.status = status;

    const data = await connectionRequest.save();

    // Send response back
    res.json({message:"conncetion request is"+status , data});
  }catch(err){
    res.status(400).send("ERROR: "+err.message);
  }
})


export default requestRouter;








