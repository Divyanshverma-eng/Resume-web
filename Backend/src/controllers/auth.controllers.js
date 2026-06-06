const userModel = require("../models/user.model")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const tokenBlacklistModel = require("../models/blacklist.model")


/**
 * @name registerUserController
 * @description controller to register a new user in the database
 * @access public
 */
async function registerUserController(req,res){

  const {username,email,password}=req.body

  if(!username||!email ||!password){
    return res.status(400).json({
      message:"please provide ,username,email and password"
    })
  }

  const isUserAlreadyExist = await userModel.findOne({
    $or:[{username},{email}]
  })

  if(isUserAlreadyExist){
    return res.status(400).json({
      message:"Account already exist with this email address"
    })  
  }

  const hash = await bcrypt.hash(password,10)

  const user = await userModel.create({
    username,
    email,
    password:hash,
  })

  const token = jwt.sign(
    {id: user._id, username: user.username},
    process.env.JWT_SECRET,
    {expiresIn:"2d"}
  )

 res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 2 * 24 * 60 * 60 * 1000
})

  res.status(201).json({
    message:"user registered successfully",
    user :{
      id:user._id,
      username:user.username,
      email:user.email,
      //  ye hum send nhi krte h password ko response me security ke liye
    }
  })



}
/**
 * 
 * @name loginUserController
 * @description controller to login a user and generate a jwt token for authentication
 * @access public
 */

async function loginUserController(req,res){
  const{email,password} = req.body

  const user = await userModel.findOne({email})

  if(!user){
    return res.status(401) .json({
      message:"Invalid email and password "
    })
  }

  const isPasswordValid=await bcrypt.compare(password,user.password)

  
 if (!isPasswordValid) {
  return res.status(401).json({ message: "Invalid email or password" })
}


  const token = jwt.sign({id:user._id,username:user.username},
    process.env.JWT_SECRET,
    {expiresIn:"2d"}
)

res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 2 * 24 * 60 * 60 * 1000
})

res.status(200).json({
  message:"user logged in successfully",
  user:{
    id:user._id,
    username:user.username,
    email:user.email
  }
})
}

/**
 *@name logoutUserController
 @description clear token from user cookie and add the token in blacklist
 */

async function logoutUserController(req,res){
   const token = req.cookies.token

   if(token){
    await tokenBlacklistModel.create({token})
   }

   res.clearCookie("token")

   res.status(200).json({
    message:"User logged out successfully"
   })
}
/**
 * @name getMeController
 * @description get the current logged in user details
 * @access private
 */

async function getMeController(req, res) {
    try {
        const user = await userModel.findById(req.user.id)
        
        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }
        
        res.status(200).json({
            message: "User details fetched successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        })
    } catch (err) {
        console.error("getMeController error:", err.message)
        res.status(500).json({ message: err.message })
    }
}



module.exports ={
  registerUserController ,loginUserController ,logoutUserController,getMeController
}