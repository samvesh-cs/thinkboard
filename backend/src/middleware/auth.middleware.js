import jwt from "jsonwebtoken";
import AppError from "../utils/AppError.js";

function authenticateUser(req, res, next) {
    const token = req.cookies?.thinkboard_token;

    if (!token) {
        throw new AppError("Authentication required", 401);
    }

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch {
        throw new AppError("Invalid or expired session", 401);
    }

    if (!decoded.userId) {
        throw new AppError("Invalid session", 401);
    }

    req.userId = decoded.userId;

    next();
}

export default authenticateUser;