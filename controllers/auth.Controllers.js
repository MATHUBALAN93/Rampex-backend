const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: "name, email and password are required" });
        }

        const exist = await User.findOne({ email });
        if (exist) {
            return res.status(409).json({ message: "email exists" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        return res.status(201).json({
            message: "user registered successfully",
            token: token
        });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "server error" });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({ message: "invalid credentials" })
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).json({ message: "invalid credentials" })
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' })
        res.status(200).json({
            message: "login successful",
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                token: token
            }
        })
    }
    catch (err) {
        res.status(500).json({ message: "server error" })
    }
};

const logout = (req, res) => {
    res.status(200).json({ message: "You have been logged out successfully" });
}
module.exports = { register, login, logout };