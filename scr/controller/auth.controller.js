const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const User = require("../models/user.model")

async function addUser(req, res) {
    const { name, email, pass } = req.body ?? {}

    if (!name || !email || typeof pass !== "string" || pass.length < 6) {
        return res.status(400).json({ message: "Name, email, and a password of at least 6 characters are required." })
    }

    try {
        const hashedPass = await bcrypt.hash(pass, 10)
        const user = await User.create({ name, email, pass: hashedPass })

        return res.status(201).json({
            message: "User added successfully.",
            user: { id: user._id, name: user.name, email: user.email }
        })
    } catch (error) {
        console.error("Failed to add user:", error)
        return res.status(500).json({ message: "Unable to add user." })
    }
}

async function loginUser(req, res) {
    const { email, pass } = req.body ?? {}

    if (typeof email !== "string" || typeof pass !== "string" || !email || !pass) {
        return res.status(400).json({ message: "Email and password are required." })
    }

    if (!process.env.JWT_SECRET) {
        console.error("JWT_SECRET is not configured.")
        return res.status(500).json({ message: "Authentication is not configured." })
    }

    try {
        const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+pass")

        if (!user || !(await bcrypt.compare(pass, user.pass))) {
            return res.status(401).json({ message: "Invalid email or password." })
        }

        const token = jwt.sign(
            { userId: user._id.toString() },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        )

        return res.status(200).json({
            message: "Login successful.",
            token,
            user: { id: user._id, name: user.name, email: user.email }
        })
    } catch (error) {
        console.error("Failed to log in user:", error)
        return res.status(500).json({ message: "Unable to log in." })
    }
}

module.exports = { addUser, loginUser }