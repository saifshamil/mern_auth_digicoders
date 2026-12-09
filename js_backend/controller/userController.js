const Users = require('../model/userModel')
const jwt = require('jsonwebtoken')

const createUser = async (req,res)=>{
    try{
       const {name,email,password,phone} = req.body
       if (!name?.trim() || !email?.trim() || !password) {
         return res.status(400).json({msg: "Name, email, and password are required"})
       }

       const user =await  Users.create({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        phone
       })
       const createdUser = user.toObject()
       delete createdUser.password

       res.status(201).json({msg : "User created successfully",
        user: createdUser
       })
       
    }catch(error) {
        console.error("Create user failed:", error)

        if (error?.code === 11000) {
          return res.status(409).json({msg: "An account with this email already exists"})
        }

        if (error?.name === "ValidationError" || error?.name === "CastError") {
          return res.status(400).json({msg: "Invalid user details"})
        }

        return res.status(500).json({msg: "Unable to create user"})
    }
}

const loginUser = async (req,res)=>{
  try{
     const {email,password} = req.body
     if (!email?.trim() || !password) {
   
       return res.status(400).json({msg: "Email and password are required"})
     }

     const user = await Users.findOne({email: email.trim().toLowerCase()})
     if (!user || user.password !== password) {
       return res.status(401).json({msg: "Invalid email or password"})
     }

     const loggedInUser = user.toObject()
     delete loggedInUser.password

        const token = jwt.sign(
        {id:user._id},
        "7f9c2b8e4a1d6f309e5b8c1a4d7e0f23b6c9a8d1e4f7023589ab4cdef0123456",
        {expiresIn : '7d'}
      )

     return res.status(200).json({msg: "Login successful", user: loggedInUser,token})
  }catch(error){
    console.error("Login failed:", error)
    return res.status(500).json({msg: "Unable to log in"})
  }
}

const getsingleUser = async (req,res)=>{
   try{
     const user = await Users.findById(req.user.id).select("-password")
     if (!user) {
       return res.status(404).json({msg: "User not found"})
     }

     return res.status(200).json({user})
   }catch(error){
     console.error("Get single user failed:", error)
     return res.status(500).json({msg: "Unable to get user"})
   }
}

const updateUser = async (req, res) => {
  try {
    const { name, email, phone } = req.body ?? {}
    if (typeof name !== "string" || !name.trim() ||
        typeof email !== "string" || !email.trim()) {
      return res.status(400).json({msg: "Name and email are required"})
    }

    const updates = {
      name: name.trim(),
      email: email.trim().toLowerCase()
    }
    if (phone !== undefined) {
      updates.phone = phone === "" ? null : phone
    }

    const user = await Users.findByIdAndUpdate(req.user.id, updates, {
      new: true,
      runValidators: true
    }).select("-password")

    if (!user) {
      return res.status(404).json({msg: "User not found"})
    }

    return res.status(200).json({msg: "Profile updated successfully", user})
  } catch (error) {
    console.error("Update profile failed:", error)

    if (error?.code === 11000) {
      return res.status(409).json({msg: "An account with this email already exists"})
    }

    if (error?.name === "ValidationError" || error?.name === "CastError") {
      return res.status(400).json({msg: "Invalid profile details"})
    }

    return res.status(500).json({msg: "Unable to update profile"})
  }
}

const deleteUser = async (req, res) => {
  try {
    const user = await Users.findByIdAndDelete(req.user.id)

    if (!user) {
      return res.status(404).json({msg: "User not found"})
    }

    return res.status(200).json({msg: "Account deleted successfully"})
  } catch (error) {
    console.error("Delete account failed:", error)
    return res.status(500).json({msg: "Unable to delete account"})
  }
}

module.exports = {createUser,loginUser,getsingleUser,updateUser,deleteUser}