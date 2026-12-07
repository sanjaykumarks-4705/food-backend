import mongoose from "mongoose";
import Cart from "../models/cartMOdel.js";
import Food from "../models/foodModel.js";

export const addCart = async (req,res)=> {
    try {
        const {user_id,food_id,quantity} = req.body;
        const data = await Cart.create({user_id,food_id,quantity});
        res.status(200).json({
            status: true,
            messa: "Food added to Cart",
            data: data
        });
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message,
            data: []
        });
    }
}

export const getcart = async (req,res) =>{
    try {
        const {user_id} = req.body;
        const data = await Cart.aggregate([
            {
                $match: {
                    user_id : new mongoose.Types.ObjectId(user_id)
                }
            },
            {
                $lookup:{
                    from: "foods",
                    localField: "food_id",
                    foreignField: "_id",
                    as: "cartDetails"
                }
            },
            {
                $unwind: {
                    path: "$cartDetails",
                    preserveNullAndEmptyArrays: true
                }
            },
            {
                $project:{
                    "cartDetails.food_name": 1,
                    "cartDetails.food_price": 1,
                    quantity: 1
                }
            }
        ]);
        res.json({
            data: data
        })
    } catch (error) {
        
    }
}