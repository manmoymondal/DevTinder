import express from 'express';
import userAuth from '../middleware/auth.js';
import ConnectionRequest from '../models/connectionRequest.js';
const userRouter = express.Router();

/*--------- List all the pending connection request for the logged in user--------*/

userRouter.get("/request/received", userAuth ,async(req,res) =>{
    try{
        const loggedInUser = req.user;
        const connectionRequests = await ConnectionRequest.find({
            toUserId: loggedInUser._id,
            status:"interested"
        }).populate("fromUserId","firstName lastName photoUrl about skills");
         //}).populate("fromUserId",["firstName","lastName"]);

        res.json({
            message : "Data Fetched Successfully",
            data: connectionRequests
        });

    }catch(err){
        res.status(400).send("ERROR: "+err.message)
    }
});

export default userRouter;
