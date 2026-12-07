import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
    category_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "category",
        required: true
    },
    food_name:{
        type: String,
        required: true
    },
    food_image: {
        type: String,
        required: true
    },
    food_description:{
        type: String,
        required: true
    },
    food_price:{
        type: Number,
        required: true
    }
},{timestamps: true});

const Food = mongoose.model("foods", foodSchema, "foods");

export default Food