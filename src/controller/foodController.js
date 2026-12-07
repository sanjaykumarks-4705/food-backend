import mongoose from "mongoose";
import Category from "../models/categoryModel.js";
import Food from "../models/foodModel.js";

export const addfood = async(req,res)=>{
    try {
        const {category_id,food_name,food_description,food_price} = req.body;
        const exist = await Category.findById(category_id);
        if(!exist){
            return res.status(400).json({
                status: false,
                message: "Category not found",
                data: []
            });
        }
        const data = await Food.create({
            category_id,
            food_name,
            food_image: req.file.path,
            food_description,
            food_price
        });
        return res.status(200).json({
            status: true,
            message: "Food Created",
            data: data
        })
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message,
            data: []
        });
    }
}

export const getfoodByCategory = async (req,res)=>{
    try {
        const {category_id,search_food} = req.body;
        // all category
        if(!category_id || !search_food){
            const data = await Food.find();
            return res.status(200).json({
                status: true,
                message: "Food Details",
                data: data
            });
        }
        // id and search for specific food
        else if(category_id && search_food){
            try {
                const data = await Food.aggregate([
                    {
                        $match:{
                            category_id: new mongoose.Types.ObjectId(category_id),
                            food_name:{
                                $regex: search_food,
                                $options: "i"
                            }
                        }
                    }
                ]);
                return res.status(200).json({
                    status: true,
                    message: "searched food details",
                    data: data
                });
            } catch (error) {
                res.status(400).json({
                    status: false,
                    message: error.message,
                    data: []
                })
            }
        }
        // specific food category
        else if(category_id){
            const exist = await Category.findById(category_id);
            if(!exist){
                return res.status(400).json({
                    status: false,
                    message: "No category found",
                    data: []
                });
            }
            const data = await Food.aggregate([
                {
                    $match: {
                        category_id: new mongoose.Types.ObjectId(category_id)
                    }
                }
            ])
            if(data.length === 0){
            return res.status(200).json({
                status: true,
                message: "NO Food Found",
                data: []
            }); 
            }
            return res.status(200).json({
                status: true,
                message: "Foods retrieved by category Id",
                data: data
            });
        }
        
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message,
            data: []
        });
    }
}