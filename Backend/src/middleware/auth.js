import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';

export const getCookieOptions = (req) => {
  const isHttps =
    process.env.NODE_ENV === 'production' ||
    Boolean(req?.secure) ||
    req?.headers?.['x-forwarded-proto'] === 'https';

  return {
    httpOnly: true,
    secure: isHttps,
    sameSite: isHttps ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  };
};

export const requireAdmin = async (req, res, next) => {
  try {
    const cookieName = process.env.COOKIE_NAME || 'portfolio_admin_token';
    const token = req.cookies?.[cookieName];
    if (!token) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return res.status(500).json({ message: 'Server auth configuration error' });
    }

    const decoded = jwt.verify(token, secret);
    const admin = await Admin.findById(decoded.id).select('-passwordHash');
    if (!admin) {
      return res.status(401).json({ message: 'Invalid or expired session' });
    }

    req.admin = admin;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired session' });
  }
};
