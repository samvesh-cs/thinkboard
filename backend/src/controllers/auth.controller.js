import { OAuth2Client } from "google-auth-library";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import AppError from "../utils/AppError.js";

const googleClientId = process.env.GOOGLE_CLIENT_ID;

if (!googleClientId) {
    throw new Error("GOOGLE_CLIENT_ID is missing in environment variables");
}

const googleClient = new OAuth2Client(googleClientId);

async function googleLogin(req, res) {
    const { credential } = req.body;

    if (!credential) {
        throw new AppError("Google credential is required", 400);
    }

    if (!process.env.JWT_SECRET || !googleClientId) {
        throw new AppError("Authentication is not configured", 500);
    }

    let payload;

    try {
        const ticket = await googleClient.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID,
        });

        payload = ticket.getPayload();
    } catch {
        throw new AppError("Invalid Google credential", 401);
    }

    if (!payload?.sub || !payload.email || !payload.email_verified) {
        throw new AppError("Google account information is invalid", 401);
    }

    let user = await User.findOne({
        googleId: payload.sub,
    });

    if (!user) {
        user = await User.create({
            googleId: payload.sub,
            email: payload.email,
            name: payload.name || "User",
            picture: payload.picture || "",
        });
    }

    const token = jwt.sign(
        { userId: user._id.toString() },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );

    res.cookie(
        "thinkboard_token",
        token,
        {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        }
    );

    res.status(200).json({
        success: true,
        message: "Google login successful",
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            picture: user.picture,
        },
    });
}

async function getCurrentUser(req, res) {
    const user = await User.findById(req.userId).select(
        "name email picture"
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
            picture: user.picture,
        },
    });
}

function logout(req, res) {
    res.clearCookie(
        "thinkboard_token",
        {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
        }
    );

    res.status(200).json({
        success: true,
        message: "Logged out successfully",
    });
}

export {
    googleLogin,
    getCurrentUser,
    logout
};
