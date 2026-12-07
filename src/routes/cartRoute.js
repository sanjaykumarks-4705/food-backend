import express from 'express'
import { addCart, getcart } from '../controller/cartController.js';

const AuthCart= express.Router();

/**
 * @swagger
 * /api/add/cart:
 *   post:
 *     summary: Add a food item to the user's cart
 *     tags: [Cart]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_id
 *               - food_id
 *             properties:
 *               user_id:
 *                 type: string
 *                 description: Unique ID of the user
 *                 example: "64f8a9b2e4b01a2b3c4d5e6f"
 *               food_id:
 *                 type: string
 *                 description: Unique ID of the food item
 *                 example: "64f8a9b2e4b09z8y7x6w5v4u"
 *               quantity:
 *                 type: integer
 *                 description: Food Quantity
 *                 example: 2
 *     responses:
 *       200:
 *         description: Item successfully added to cart
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Item added to cart successfully"
 *       400:
 *         description: Missing or invalid user_id or food_id
 *       401:
 *         description: Unauthorized (Invalid or missing token)
 *       500:
 *         description: Internal server error
 */
AuthCart.post('/add/cart',addCart);

/**
 * @swagger
 * /api/get/cart:
 *   post:
 *     summary: Retrieve user cart
 *     tags: [Cart]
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
 *                 example: "64f8a9b2c3d4e5f6a7b8c9d0"
 *     responses:
 *       200:
 *         description: Cart retrieved successfully
 *       400:
 *         description: Missing or invalid user_id
 *       401:
 *         description: Unauthorized
 */
AuthCart.post('/get/cart',getcart);
export default AuthCart