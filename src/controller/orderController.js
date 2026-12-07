import Order from "../models/orderModel.js";

export const addOrder = async (req,res) =>{
    try {
        const {user_id,name,address,subtotal,foods,delivery} = req.body;
        const lorder = await Order.findOne().sort({createdAt: -1});
        // console.log(lorder);
        
        let num = 1;
        if(lorder && lorder.order_id){
            const lnum = parseInt(lorder.order_id.replace("Order #",''),10);
            if(!isNaN(lnum)){
                num = lnum +1;
            }
        }
        const order = `Order #${String(num).padStart(3, '0')}`;
        const data = await Order.create({
            user_id,
            order_id: order,
            name,
            address,
            subtotal,
            delivery,
            foods,
            date: new Date()
        }) 
        res.status(200).json({
            status: true,
            message: "Order Created",
            data: data
        })
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message,
            data: []
        })
    }
}

export const getOrders = async (req,res) =>{
    try {
        const {user_id} = req.body;
        const data = await Order.find({user_id});
        if(!data){
            return res.status(400).json({
                status: false,
                message: "No orders found",
                data: []
            });
        }
        res.status(200).json({
            status: true,
            message: "User Oders",
            data: data
        })
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message,
            data: []
        });console.log(error);
        
    }
}