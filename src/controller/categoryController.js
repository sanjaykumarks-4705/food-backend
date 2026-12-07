import Category from "../models/categoryModel.js";

export const addCategory = async (req,res)=>{
    try {
        const {category_name} = req.body;
        if(!category_name){
            return res.status(400).json({
                status: false,
                message: "Enter Category",
                data: []
            })
        }
        const data = await Category.create({category_name});
        return res.status(200).json({
            status: true,
            message: "Category Created",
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

export const getCategory = async (req,res) =>{
    try {
        const data = await Category.find();
        res.status(200).json({
            status: true,
            message: "Category Details",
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