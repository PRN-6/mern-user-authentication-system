const express = require("express")
const User = require("../models/User")
const bycrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")



const router = express.Router()

router.post("/register", async (req,res) => {

    //get the inputs
    const {name,email,password} = req.body

    //if user already exists find by email in database
    const userExists = await User.findOne({email})

    if(userExists){
        return res.status(400).json({message: "User already exists"})
    }
    
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bycrypt.hash(password,salt)

    const user = await User.create({
        name,
        email,
        password: hashedPassword

    })
    res.status(200).json({message: "User created successfully"})
})

router.post("/login", async (req,res) => {
    const {email,password} = req.body

    const user = await User.findOne({email})
    
    if(!user){
        return res.status(400).json({message: "Invalid credentials"})   
    }

    const isPasswordValid = await bycrypt.compare(password, user.password)

    if(!isPasswordValid){
        return res.status(400).json({message:"invalid password"})
    }

    const token = jwt.sign(
        {id: user._id},
        process.env.JWT_KEY,
        {expiresIn:'1d'}
    )
    res.json({token})
    
})

module.exports = router