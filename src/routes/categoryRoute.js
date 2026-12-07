import express from 'express'
import { addCategory, getCategory } from '../controller/categoryController.js';

const AuthCategory = express.Router();

/**
 * @swagger
 * /api/add/category:
 *   post:
 *     summary: Add Category
 *     tags: [Categories]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - category_name
 *             properties:
 *               category_name:
 *                 type: string
 *                 example: Electronics
 *     responses:
 *       200:
 *         description: Category Added Successfully
 *       400:
 *         description: Error found
 */

AuthCategory.post('/add/category',addCategory);

/**
 * @swagger
 * /api/get/category:
 *   get:
 *     summary: Get all categories
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: A list of all categories
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     description: MongoDB ObjectId of the category
 *                     example: "64f1a2b3c4d5e6f7a8b9c0d1"
 *                   category_name:
 *                     type: string
 *                     description: Name of the category
 *                     example: "Pizza"
 *       500:
 *         description: Internal server error
 */
AuthCategory.get('/get/category',getCategory);
export default AuthCategory