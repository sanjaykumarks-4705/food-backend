import express from 'express'
import dotenv from 'dotenv'
import swaggerUi from 'swagger-ui-express'
import dbConnection from './src/config/db.js';
import AuthUser from './src/routes/userRoute.js';
import swaggerSpec from './src/config/swagger.js';
import AuthCategory from './src/routes/categoryRoute.js';
import AuthFood from './src/routes/foodRoute.js';
import AuthCart from './src/routes/cartRoute.js';
import AuthOrder from './src/routes/orderRoute.js';

dotenv.config();
let port = process.env.PORT;
const app = express();

app.use(express.json());
app.use('/apidocs',swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/api',AuthUser);
app.use('/api',AuthCategory);
app.use('/api',AuthFood);
app.use('/api',AuthCart);
app.use('/api',AuthOrder);

await dbConnection();
app.listen(port, ()=>{
    console.log("Server connected to the PORT=",port);
})