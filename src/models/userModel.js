import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        minLength: 3,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        minLength: 8,
        required: true
    }
},{timestamps: true});
const User = mongoose.model("users",userSchema,"users");

export default User