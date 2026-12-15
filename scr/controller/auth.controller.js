const bcrypt = require("bcryptjs")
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

module.exports = { addUser }