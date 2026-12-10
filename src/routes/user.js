import express from 'express';
import userAuth from '../middleware/auth.js';
import ConnectionRequest from '../models/connectionRequest.js';
const userRouter = express.Router();


const USER_SAFE_DATA = "firstName lastName photoUrl about skills"; 

/*--------- List all the pending connection request for the logged in user--------*/

userRouter.get("/request/received", userAuth ,async(req,res) =>{
    try{
        const loggedInUser = req.user;
        const connectionRequests = await ConnectionRequest.find({
            toUserId: loggedInUser._id,
            status:"interested"
        }).populate("fromUserId", USER_SAFE_DATA);
         //}).populate("fromUserId",["firstName","lastName"]);

        res.json({
            message : "Data Fetched Successfully",
            data: connectionRequests
        });

    }catch(err){
        res.status(400).send("ERROR: "+err.message)
    }
});

userRouter.get("/connections",userAuth,async(req,res)=>{
    try{
        const loggedInUser = req.user;
        const connectionRequests = await ConnectionRequest.find({
            $or: [
                {toUserId:loggedInUser._id, status: "accepted"},
                {fromUserId:loggedInUser._id, status: "accepted"},
            ],
        }).populate("fromUserId",USER_SAFE_DATA);

        const data = connectionRequests.map((row)=>row.fromUserId);


        res.json({data});
    }catch(err){
        res.status(400).send("ERROR: "+err.message);
    }
})
export default userRouter;
