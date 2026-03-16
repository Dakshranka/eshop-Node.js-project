const jwt=require('jsonwebtoken');
const generateToken=(userId)=>{
    const secret=process.env.JWT_SECRET || 'fallback_secret';
    const expiresIn=process.env.JWT_EXPIRES_IN || '1h';
    return jwt.sign({userId},secret,{expiresIn});
}
const verifyToken=(token)=>{
    const secret=process.env.JWT_SECRET || 'fallback_secret';
    return jwt.verify(token,secret);
}
module.exports={generateToken,verifyToken};