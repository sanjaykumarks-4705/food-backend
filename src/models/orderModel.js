import mongoose from 'mongoose'

const orderSchema = new mongoose.Schema({
    user_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true
    },
    order_id:{
        type: String
    },
    name:{
        type: String,
        required: true,
    },
    address: {
        type: String,
        required: true
    },
    subtotal:{
        type: Number,
        required: true,
    },
    delivery: {
        type: Number,
        required: true
    },
    foods:[
        {
            food_name: { type: String},
            food_quantity: {type: Number}
        }
    ],
    date: {
        type: Date,
        default: Date.now
    }
},{timestamps: true});
const Order = mongoose.model("orders", orderSchema, "orders");

export default Order