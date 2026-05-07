import jwt from "jsonwebtoken";
import { config } from "dotenv";

config();

export const verifyToken = () => (req, res, next) => {
  try {
    const cookieToken = req.cookies?.token;
    const authHeader = req.headers.authorization;
    const bearerToken = authHeader?.startsWith("Bearer ")
      ? authHeader.slice("Bearer ".length).trim()
      : undefined;

    const token = cookieToken ?? bearerToken;

    if (!token) {
      return res.status(401).json({ message: "plz login" });
    }

    const decodedToken = jwt.verify(token, process.env.SECRET_KEY);
    req.user = decodedToken;
    next();
  } catch (err) {
    console.log(err)
    return res
      .status(401)
      .json({ message: "session expired..plz login again" });
  }
};
