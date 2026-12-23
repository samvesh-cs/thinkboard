function createRateLimiter(limiter) {
    return async function rateLimiter(req, res, next) {
        try {
            const identifier = req.ip || "unknown";
            const { success } = await limiter.limit(identifier);

            if (!success) {
                return res.status(429).json({
                    success: false,
                    message: "Too many requests. Please try again later.",
                });
            }

            next();
        } catch (error) {
            if (import.meta.env.DEV) {
                console.error("Rate limiter error:", error);
            }
            next(error);
        }
    };
}

export default createRateLimiter;