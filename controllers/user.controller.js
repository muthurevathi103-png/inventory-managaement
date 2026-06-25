const users = require("../models/user.model");

// Register

const registerUser = (req, res) => {

    const { username, email, password } = req.body;

    const userExists = users.find(
        user => user.email === email
    );

    if (userExists) {
        return res.status(400).json({
            message: "User Already Exists"
        });
    }

    const newUser = {
        id: Date.now(),
        username,
        email,
        password
    };

    users.push(newUser);

    res.status(201).json({
        message: "Registration Successful",
        user: newUser
    });
};

// Login

const loginUser = (req, res) => {

    const { email, password } = req.body;

    const user = users.find(
        user =>
            user.email === email &&
            user.password === password
    );

    if (!user) {
        return res.status(401).json({
            message: "Invalid Credentials"
        });
    }

    res.status(200).json({
        message: "Login Successful",
        token: "inventory-token"
    });
};

module.exports = {
    registerUser,
    loginUser
};