import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
    user_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required : true
    },
    food_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "foods",
        required : true
    },
    quantity: {
        type: Number,
        required: true
    }
},{timestamps: true});
const Cart = mongoose.model("cart", cartSchema, "cart_data");

export default Cart