import express from 'express'
import { addOrder, getOrders } from '../controller/orderController.js';

const AuthOrder = express.Router();

/**
 * @swagger
 * /api/add/order:
 *   post:
 *     summary: Create a new food order
 *     tags: [Orders]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_id
 *               - name
 *               - address
 *               - subtotal
 *               - delivery
 *             properties:
 *               user_id:
 *                 type: string
 *                 description: MongoDB ObjectId referencing the users collection
 *                 example: "65f1a2b3c4d5e6f7a8b9c0d1"
 *               name:
 *                 type: string
 *                 description: Name of the customer placing the order
 *                 example: "Arjun"
 *               address:
 *                 type: string
 *                 description: Delivery address
 *                 example: "Coimbatore"
 *               subtotal:
 *                 type: number
 *                 description: Order subtotal before delivery charges
 *                 example: 450
 *               delivery:
 *                 type: number
 *                 description: Delivery fee
 *                 example: 50
 *               foods:
 *                 type: array
 *                 description: List of ordered food items
 *                 items:
 *                   type: object
 *                   properties:
 *                     food_name:
 *                       type: string
 *                       example: "Margherita Pizza"
 *                     food_quantity:
 *                       type: number
 *                       example: 2
 *     responses:
 *       201:
 *         description: Order created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                   example: "65f1a2b3c4d5e6f7a8b9c0d9"
 *                 user_id:
 *                   type: string
 *                   example: "65f1a2b3c4d5e6f7a8b9c0d1"
 *                 order_id:
 *                   type: string
 *                   example: "Order #001"
 *                 name:
 *                   type: string
 *                   example: "Arjun"
 *                 address:
 *                   type: string
 *                   example: "Coimbatore"
 *                 subtotal:
 *                   type: number
 *                   example: 450
 *                 delivery:
 *                   type: number
 *                   example: 50
 *                 foods:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       food_name:
 *                         type: string
 *                         example: "Margherita Pizza"
 *                       food_quantity:
 *                         type: number
 *                         example: 2
 *                 date:
 *                   type: string
 *                   format: date-time
 *                   example: "2026-12-07T10:18:00.000Z"
 *       400:
 *         description: Missing required fields or invalid input data
 *       500:
 *         description: Internal server error
 */
AuthOrder.post('/add/order',addOrder);

/**
 * @swagger
 * /api/get/orders:
 *   post:
 *     summary: Get all orders for a specific user
 *     tags: [Orders]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_id
 *             properties:
 *               user_id:
 *                 type: string
 *                 description: MongoDB ObjectId of the user whose orders are being fetched
 *                 example: "65f1a2b3c4d5e6f7a8b9c0d1"
 *     responses:
 *       200:
 *         description: List of orders retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     example: "65f1a2b3c4d5e6f7a8b9c0d9"
 *                   user_id:
 *                     type: string
 *                     example: "65f1a2b3c4d5e6f7a8b9c0d1"
 *                   order_id:
 *                     type: string
 *                     example: "Order #001"
 *                   name:
 *                     type: string
 *                     example: "Arjun"
 *                   address:
 *                     type: string
 *                     example: "Coimbatore"
 *                   subtotal:
 *                     type: number
 *                     example: 450
 *                   delivery:
 *                     type: number
 *                     example: 50
 *                   foods:
 *                     type: array
 *                     items:
 *                       type: object
 *                       properties:
 *                         food_name:
 *                           type: string
 *                           example: "Margherita Pizza"
 *                         food_quantity:
 *                           type: number
 *                           example: 2
 *                   date:
 *                     type: string
 *                     format: date-time
 *                     example: "2026-12-07T10:20:00.000Z"
 *       400:
 *         description: Missing or invalid user_id in request body
 *       404:
 *         description: No orders found for this user
 *       500:
 *         description: Internal server error
 */
AuthOrder.post('/get/orders',getOrders);
export default AuthOrder