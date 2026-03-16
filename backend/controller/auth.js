import User from "../model/user.js"
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
export const register=  async (req,res)=>{
    try {
        const {name,email,password} = req.body;
        if (!name||!email||!password){
            return res.status(400).json({ 
                message: 'All fields are required' 
            });
        }
        const existingUser = await User.findOne({email});
        
             if (existingUser) {
            if (existingUser.email === email) {
                return res.status(400).json({ 
                    message: 'Email already exists' 
                });
            }
            
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const user = new User({
            name,
            email,
            password: hashedPassword
        });
        await user.save();
        res.status(201).json({ message: 'User registered successfully', user: { name, email } });
    } catch (error) {
         console.error('Registration error details:', {
            name: error.name,
            message: error.message,
            stack: error.stack,
            errors: error.errors
        });
        
        // Handle Mongoose validation errors
        if (error.name === 'ValidationError') {
            const errors = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({ 
                message: errors.join(', ') 
            });
        }
        
        // Handle duplicate key errors
        if (error.code === 11000) {
            const field = Object.keys(error.keyPattern)[0];
            return res.status(400).json({ 
                message: `${field} already exists` 
            });
        }
        
        res.status(500).json({ message: 'Server error during registration' });
    }
    }
export const login=async(req,res)=>{
        try{
           const { email, password } = req.body;
           const user = await User.findOne({ email });
           if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Check password
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        // Generate JWT token
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET || 'your-secret-key',
            { expiresIn: '24h' }
        );
        res.json({message:"Login Successful",token});
        }
        catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error during login' });
    }
    }
