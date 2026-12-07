import User from "../models/userModel.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const addUser = async (req,res) =>{
    try {
        const {name,email,password} = req.body;
        const hash_pass = await bcrypt.hash(password,10);
        const exist = await User.findOne({email: email});
        if(exist){
            return res.status(400).json({
                status: true,
                message: "User Already exist",
                data: []
            });
        }
        else if(!exist){
            const data = await User.create({
                name,
                email,
                password: hash_pass
            });
            return res.status(200).json({
                status: true,
                message: "user created successfully",
                data: data
            });
        }
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message ,
            data: []
        })
    }
}

export const loginUser = async(req,res) =>{
    try {
        const {email,password} = req.body;
        const data = await User.findOne({email: email});
        if(!data){
            return res.status(400).json({
                status: true,
                message: "User not found",
                data: []
            });
        }
        else if(data){
            const result = await bcrypt.compare(password, data.password)
            if(!result){
                return res.status(400).json({
                    status: false,
                    message: "Invalid Password",
                    data: []
                })
            }
            const token = jwt.sign(
                {userId : data._id},
                process.env.SECRET_KEY,
                {expiresIn: "1h"}
            );
            return res.status(200).json({
                status: true,
                message: "Login Successfully",
                data: data.email,
                token : token
            })
        }
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message,
            data: []
        });
    }
} 

export const profile = async (req,res) =>{
    try {
        const user = await User.findById(req.user.userId).select("-password");
        if (!user) {
            return res.status(404).json({
                message: "User not found",
                data: []
            });
        }

        res.status(200).json({
            status: true,
            message: "Profile fetched successfully",
            data: user
        });

    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message,
            data: []
        })
    }
}