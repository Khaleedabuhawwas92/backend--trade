import jwt from 'jsonwebtoken';
export function signJWT(sub) {
  return jwt.sign({ sub }, process.env.JWT_SECRET, { expiresIn: '7d' });
}
