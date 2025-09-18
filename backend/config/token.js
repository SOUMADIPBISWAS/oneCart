import jwt from "jsonwebtoken"

const JWT_SECRET = "969c19b230749a0a954c04e39a861a8f"

export const genToken = async(userId) =>{
    try {
        let token = await jwt.sign({userId}, JWT_SECRET , {expiresIn:"7d"})
        return token
    } catch (error) {
        console.log("token error")
    }
}