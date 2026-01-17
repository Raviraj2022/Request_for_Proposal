import bcrypt  from "bcrypt";

// import { PrismaClient } from "../../generated/prisma/client.js";
import prisma from "../prisma.js";
import { signToken } from "../utils/jwt.js";

// const prisma = new PrismaClient();

export const signUpService = async(
    name: string,
    email: string,
    password: string
)=>{

   
    const existingUser = await prisma.user.findUnique({where : {email}});

    //  console.log(existingUser);
    if(existingUser){
        throw new Error("Email already registered");
    }

const hashedPassword = await bcrypt.hash(password, 10);

const user = await prisma.user.create({
    data: {
        name,
        email,
        password: hashedPassword
        
    },
});

console.log(user);
const token = signToken({userId : user.id});

return {user, token};

};


export const signInService = async(
    email: string,
    password : string
)=>{
    const user = await prisma.user.findUnique({where: {email}});

    if(!user){
        throw new Error("Invalid  Credentials");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if(!isMatch){
        throw new Error("Invalid Credential");

    }
    const token = signToken({userId : user.id});

    return {token, user};
}