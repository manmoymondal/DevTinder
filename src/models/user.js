import mongoose from "mongoose";
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true
  },
  lastName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    validate(value){

      if(!validator.isEmail(value)){
        throw new Error("Email is not valid");
      }
    }
  },
  password: {
    type: String,
    required: true,
    //validate(value){

     // if(!validator.isStrongPassword(value)){
        //throw new Error("Password is not strong enough");
      //}
    },
  
  age:{
    type: Number,
    min: 18,
    max: 100,
  },
  gender:{
    type: String,
    enum: {
      values: ["male","female","othres"],
      message: `{value} is not a valid gender`,
    },
    validate(value){                          // This is a custom validator function to check  if the gender valid or not. If the value is not valid thenn it will throw an error and the data will not be saved in databse.
      if(!["male","female","others"].includes(value)){
        throw new Error("Gender is not valid ");
      }
    }
 },
  photoUrl:{
    type: String,
    default: "https://kristalle.com/wp-content/uploads/2020/07/dummy-profile-pic-1.jpg",
    validate(value){

      if(!validator.isURL(value)){
        throw new Error("Photo URL is not valid");
      }
    }
 },
  about:{
    type: String,
    default: "Hey there! I am using this app."
  },
  skills: {
    type: [String],
  }
}, {
  timestamps: true
});

userSchema.methods.getJWT = async function(){
  const user = this;
   const token = jwt.sign({ _id: user._id }, "DEV@Tinder$790", { expiresIn: '1d' });
   return token;
};

userSchema.methods.validatePassword = async function(passwordInputByUser){
  const user = this;
  const passwordHash = user.password;

  const isPasswordValid = await bcrypt.compare(passwordInputByUser,passwordHash);
  
  return isPasswordValid;
}
export default mongoose.model("User",userSchema);