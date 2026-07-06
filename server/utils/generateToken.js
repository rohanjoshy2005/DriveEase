import jwt from "jsonwebtoken";

/**
 * Generate JWT Token
 * @param {String} userId
 * @returns {String}
 */
const generateToken = (userId) => {
  return jwt.sign(
    {
      id: userId,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRE || "7d",
    }
  );
};

export default generateToken;