import  bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Response } from 'express';
import { prisma } from '../lib/prisma';
import { AuthRequest } from '../middlewares/auth.middleware';

const JWT_SECRET = process.env.JWT_SECRET || "todo@#$123";
if(!JWT_SECRET){
    throw new Error("JWT _secret is required");
}


interface JwtPayload {
  userId: string;
}


export const registerUser = async(email:string, password:string)=>{
    const hashedPassword= await bcrypt.hash(password,10);
    return prisma.user.create({
        data:{
            email,
            password:hashedPassword
        }
    })
}

export const loginUser=async(email:string, password:string)=>{
    const user = await prisma.user.findUnique({where:{email}});
    if(!user)  throw new Error("User not found !");
    const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch) throw new Error("inavlid passowrd");
    const accessToken  = jwt.sign(
        {userId:user.id} as JwtPayload,
        JWT_SECRET,
        {expiresIn:'15m'}
    )
    const refreshToken = jwt.sign(
  { userId: user.id },
  JWT_SECRET,
  { expiresIn: '7d' }
);

 //  SAVE refresh token in DB (THIS IS YOUR QUESTION)
  await prisma.user.update({
    where: { id: user.id },
    data: { refreshToken }
  });

    return {user, accessToken, refreshToken }
}



export const logout = async (req: AuthRequest, res: Response): Promise<void> => {
  await prisma.user.update({
    where: { id: req.userId },
    data: { refreshToken: null }
  });

  res.json({ message: "Logged out" });
};
