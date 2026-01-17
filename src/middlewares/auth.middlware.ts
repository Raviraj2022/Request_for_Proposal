import { Request, Response, NextFunction } from "express";
import Jwt  from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "Mayudwejhdbjseefjeergerrweefw";

export const authMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
)=>{
    const token = req.headers.authorization?.split(" ")[1];

    if(!token){
        return res.status(401).json({message: "Unauthorized"});
    }

    try {
        const decoded = Jwt.verify(token, JWT_SECRET);
        (req as any).user = decoded;
        next();
    } catch (error:any) {
        res.status(401).json({message: "Invalid Token"});
    }
}