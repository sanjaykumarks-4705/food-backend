import jwt from 'jsonwebtoken'

const authjwt = (req,res,next) =>{ 
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(400).json({
                message: "Token not found"
            });
        }

        const token = authHeader.split(" ")[1];

        const verify = jwt.verify(token, process.env.SECRET_KEY);
        req.user = verify;
        next();
    } catch (error) {
        console.log(error);
    }
}

export default authjwt