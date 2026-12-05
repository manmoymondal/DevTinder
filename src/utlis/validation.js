import validator from "validator";

 const validateSignupData = (req)=>{
    const {firstName,lastName,email,password} = req.body;

    if(!firstName){
        throw new Error("please provide your first name ");
    }
    if(!lastName){
        throw new Error("please provide your last name ");
    }
    else if (firstName.length<4 || lastName.length>50){
        throw new Error("First name and last name must be between 4 and 50 characters");
    }

    else if(!email || !validator.isEmail(email)){
        throw new Error("Please provide a valid email address");
    }

   // else if(!password ){
        //throw new Error("Please provide a valid password");
   // }
};


const   validateEditProfileData = (req) => {
    const allowedEditFields =["firstName","lastName","age","gender","about"];

    const isEditAllowed = Object.keys(req.body).every((field)=>allowedEditFields.includes(field));
    
    return isEditAllowed;
}

export { validateEditProfileData };
export default validateSignupData;


