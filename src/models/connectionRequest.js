import mongoose  from "mongoose";

const connectionRequestSchema = new mongoose.Schema(
    {
    fromUserId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",        // Refrence to the User Collection
        required: true
    },
    toUserId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required: true
    },
    status:{
        type: String ,
        required: true,
        enum: {
            values: ["ignored", "interested", "accepted", "rejected"],
            message: `{value} is incorrect status type`,
        },
    },
},
    {
        timestamps: true,
    },

);


connectionRequestSchema.index({ fromUserId :1, toUserId: 1});

/*
connectionRequestSchema.pre("save",function(next){
    const connectionRequest = this ;
    //Check if the fromUserId and toUserId smae or not
    if(connectionRequest.fromUserId.equals(connectionRequest.toUserId)){
        throw new Error("Cannot send connection request to yourslef");
    }
    next();
})
*/
const ConnectionRequest = new mongoose.model("ConnectionRequest",connectionRequestSchema);


export default ConnectionRequest;










