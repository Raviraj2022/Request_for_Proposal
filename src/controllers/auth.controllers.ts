import { Request, Response } from "express";


import { signInService, signUpService } from "../services/auth.service.js";


export const signup = async(req: Request, res: Response)=>{
    try {
        // console.log(req.body);
        const {name, email, password} = req.body;
        const data = await signUpService(name,  email, password);
        // console.log(data);
        res.status(201).json(data);
    } catch (error :any) {
        res.status(400).json({message: error.message})
    }
}

export const signin = async(req: Request, res: Response)=>{
    try {
        const {email, password} = req.body;
        const data = await signInService( email, password);
        res.status(201).json(data);
    } catch (error :any) {
        res.status(401).json({message: error.message})
    }
}