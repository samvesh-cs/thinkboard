import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import AppError from "../utils/AppError.js";

const isProduction = process.env.NODE_ENV === "production";

const cookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60 * 1000,
};

function createSession(user, res) {
    const token = jwt.sign(
        { userId: user._id.toString() },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );

    res.cookie("thinkboard_token", token, cookieOptions);
}

async function registerUser(req, res) {
    const { name, email, password } = req.body;

    if (!name?.trim() || !email?.trim() || !password) {
        throw new AppError("All fields are required", 400);
    }

    if (password.length < 8) {
        throw new AppError("Password must be at least 8 characters", 400);
    }

    const normalizedEmail = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
        throw new AppError("Please enter a valid email address", 400);
    }

    const existingUser = await User.findOne({
        email: normalizedEmail,
    });

    if (existingUser) {
        throw new AppError("Email is already registered", 409);
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword,
    });

    createSession(user, res);

    res.status(201).json({
        success: true,
        message: "Account created successfully",
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
        },
    });
}

async function loginUser(req, res) {
    const { email, password } = req.body;

    if (!email?.trim() || !password) {
        throw new AppError("Email and password are required", 400);
    }

    const user = await User.findOne({
        email: email.trim().toLowerCase(),
    }).select("+password");

    if (!user) {
        throw new AppError("Invalid email or password", 401);
    }

    const isPasswordCorrect = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordCorrect) {
        throw new AppError("Invalid email or password", 401);
    }

    createSession(user, res);

    res.status(200).json({
        success: true,
        message: "Login successful",
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
        },
    });
}

async function getCurrentUser(req, res) {
    const user = await User.findById(req.userId).select(
        "name email"
    );

    if (!user) {
        throw new AppError("User not found", 401);
    }

    res.status(200).json({
        success: true,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
        },
    });
}


function logout(req, res) {
    res.clearCookie("thinkboard_token", {
        httpOnly: cookieOptions.httpOnly,
        secure: cookieOptions.secure,
        sameSite: cookieOptions.sameSite,
        path: cookieOptions.path,
    });

    res.status(200).json({
        success: true,
        message: "Logged out successfully",
    });
}

export {
    registerUser,
    loginUser,
    getCurrentUser,
    logout,
};
