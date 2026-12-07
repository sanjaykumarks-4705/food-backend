import swaggerJSDoc from "swagger-jsdoc";

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: "Food App Api",
            version: '1.0.0',
            description: "Api Documentation"
        },
        components: {
            securitySchemes: {
                bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
                },
            },
        },
        servers: [{
            url:"http://localhost:5009"
        }]
    },
    apis: ["./src/routes/*.js"]
};
const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec