import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true
  },
  lastName: {
    type: String,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true
  },
  age:{
    type: Number,
    min: 18,
    max: 100,
  },
  gender:{
    type: String,
    validate(value){                          // This is a custom validator function to check  if the gender valid or not. If the value is not valid thenn it will throw an error and the data will not be saved in databse.
      if(!["male","female","others"].includes(value)){
        throw new Error("Gender is not valid ");
      }
    }
 },
  photoUrl:{
    type: String,
    default: "https://kristalle.com/wp-content/uploads/2020/07/dummy-profile-pic-1.jpg"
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

const User = mongoose.model("user", userSchema);

export default User;