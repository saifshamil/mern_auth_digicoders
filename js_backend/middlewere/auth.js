const jwt = require('jsonwebtoken')

const auth = async (req,res,next)=>{
    try{
      const token = req.headers.authorization
      if(!token){
        return res.status(401).json({msg : "user not Authorized"})
      }
      const decoded = jwt.verify(token,"7f9c2b8e4a1d6f309e5b8c1a4d7e0f23b6c9a8d1e4f7023589ab4cdef0123456")
      req.user = decoded
      next()
    }catch {
        return res.status(401).json({msg : "Invalid or expired token"})
    }
}

module.exports = auth