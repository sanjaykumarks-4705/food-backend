import express from 'express'
import { addfood, getfoodByCategory } from '../controller/foodController.js';
import upload from '../middleware/upload.js';

const AuthFood = express.Router();

/**
 * @swagger
 * /api/add/food:
 *   post:
 *     summary: Add a new food item with an image upload
 *     tags: [Food]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - category_id
 *               - food_name
 *               - folder
 *               - food_image
 *               - food_description
 *               - food_price
 *             properties:
 *               category_id:
 *                 type: string
 *                 description: MongoDB ObjectId referencing the category
 *                 example: "64f1a2b3c4d5e6f7a8b9c0d1"
 *               food_name:
 *                 type: string
 *                 description: Name of the food item
 *                 example: "Margherita Pizza"
 *               folder:
 *                 type: string
 *                 description: Folder to save image
 *                 example: "Burgers"
 *               food_image:
 *                 type: string
 *                 format: binary
 *                 description: Image file of the food item
 *               food_description:
 *                 type: string
 *                 description: Detailed description of the food item
 *                 example: "Classic pizza topped with fresh mozzarella, tomatoes, and basil."
 *               food_price:
 *                 type: number
 *                 description: Price of the food item
 *                 example: 300
 *     responses:
 *       201:
 *         description: Food item created successfully
 *       400:
 *         description: Validation error or missing required fields
 *       500:
 *         description: Internal server error
 */

AuthFood.post('/add/food',upload.single("food_image"),addfood);

/**
 * @swagger
 * /api/get/foods:
 *   post:
 *     summary: Get food
 *     tags: [Food]
 *     requestBody:
 *       required: true
 *       content:
 *        application/json:
 *           schema:
 *             type: object
 *             required:
 *              - category_id
 *              - search_food
 *             properties:
 *               category_id:
 *                 type: string
 *                 example: "65f1a2b3c4d5e6f7a8b9c0d1"
 *                 description: The unique identifier of the food category
 *               search_food:
 *                 type: string
 *                 example: "burger"
 *                 description: food name
 *     responses:
 *       200:
 *         description: List of food items belonging to the specified category
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     example: "64f1a2b3c4d5e6f7a8b9c0d9"
 *                   category_id:
 *                     type: string
 *                     example: "64f1a2b3c4d5e6f7a8b9c0d1"
 *                   food_name:
 *                     type: string
 *                     example: "Margherita Pizza"
 *                   food_image:
 *                     type: string
 *                     example: "uploads/Pizzas/pizza.jpg"
 *                   food_description:
 *                     type: string
 *                     example: "Classic pizza topped with fresh mozzarella, tomatoes, and basil."
 *                   food_price:
 *                     type: number
 *                     example: 300
 *       400:
 *         description: Invalid category ID format
 *       404:
 *         description: No food items found for this category
 *       500:
 *         description: Internal server error
 */
AuthFood.post('/get/foods',getfoodByCategory)
export default AuthFood