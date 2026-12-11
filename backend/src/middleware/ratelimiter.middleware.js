import ratelimit from "../config/upstash.js"

async function rateLimiter(req,res,next){
    try {
        const {success} = await ratelimit.limit(req.ip)

        if(!success){
            return res.status(429).json({
                success:false,
                message:"Too many request, please try again later"
            })
        }
        next()
        
    } catch (error) {
        console.error("Rate Limit Error",error)
        next(error)
    }
} 

export default rateLimiter