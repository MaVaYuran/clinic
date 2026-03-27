const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET;

function auth(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    return res.redirect('/login');
  }

  try {
    const verifiedResult = jwt.verify(token, JWT_SECRET);
    req.user = {
      email: verifiedResult.email,
    };
    next();
  } catch (error) {
    console.error('JWT verification error', error);
    res.clearCookie('token');
    res.redirect('/login');
  }
}

module.exports = auth;
