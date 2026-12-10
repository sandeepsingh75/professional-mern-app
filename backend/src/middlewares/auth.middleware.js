import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import jwt from 'jsonwebtoken';

export const verifyJWT = async (req, _, next) =>{    // jab req, res me kisi ka use na ho to use "_" likhte hai
    try {
        const token = req.cookies?.accesstoken || req.headers("Authorization")?.replace("Bearer ","");
    
        if(!token){
            throw new ApiError(401, "unauthorized request")
        }
    
        const decodedToken =  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    
        const user = await User.findById(decodedToken._id).select("-password -refreshToken")
    
        if(!user){
            //TODO: discuss about front end
            throw new ApiError(401, "Invalid Access Token");
        }
    
        req.user = user;
        next();
    } catch (error) {
        throw new ApiError(401, error?.message || "Invalid access token")
    }
}