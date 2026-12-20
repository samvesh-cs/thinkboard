import jwt from "jsonwebtoken";
import AppError from "../utils/AppError.js";

function authenticateUser(req, res, next) {
    const token = req.cookies?.thinkboard_token;

    if (!token) {
        throw new AppError("Authentication required", 401);
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.userId = decoded.userId;

        next();
    } catch {
        throw new AppError("Invalid or expired session", 401);
    }
}

export default authenticateUser;
