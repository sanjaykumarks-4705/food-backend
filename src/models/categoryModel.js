import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
    category_name:{
        type: String,
        required: true
    }
},{timestamps: true});

const Category = mongoose.model("category", categorySchema,"category");

export default Category