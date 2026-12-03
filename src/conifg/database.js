import mongoose from 'mongoose';

const connectDB = async()=>{
    await mongoose.connect("mongodb+srv://monmoymondal527_db_user:wIWDzVYOJDfNmnXo@cluster0.kwki3l4.mongodb.net/DevTinder");
}


export default connectDB;