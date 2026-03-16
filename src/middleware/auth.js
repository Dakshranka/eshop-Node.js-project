const jwt=require('jsonwebtoken');
const User=require('../api/models/user.model');
const authenticate=async(req,res,next)=>{
    try {
        const token=req.header('Authorization').replace('Bearer ','');
        if(!token){
            res.status(401).json({
                error:true,
                message:'Authentication token is required',
            });
            return;
        }
        const decoded=jwt.verify(token,process.env.JWT_SECRET || 'fallback_secret');
        const user=await User.findOne({_id:decoded.userId}).select('+password');
        if(!user){
            return res.status(401).json({
                error:true,
                message:'Invalid authentication token',
            });
        }
        req.user=user;
        next();
    } catch (error) {
        res.status(401).json({
            error:true,
            message:'Invalid authentication token',
        });
    }
};
const authorize=(...roles)=>{
    return (req,res,next)=>{
        if(!req.user){
            return res.status(401).json({
                error:true,
                message:'Authentication required',
            });
        }
        if(!roles.includes(req.user.role)){
            return res.status(403).json({
                error:true,
                message:'forbidden: insufficient permissions',
            });
        }
        next();
    };
};
module.exports={authenticate,authorize};