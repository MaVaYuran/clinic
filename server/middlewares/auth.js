const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET;

function auth(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    return res
      .status(401)
      .json({ error: 'Unauthorized', message: 'No tocken provided' });
  }

  try {
    const verifiedResult = jwt.verify(token, JWT_SECRET);
    req.user = {
      email: verifiedResult.email,
    };
    next();
  } catch (error) {
    res.json({ error: 'JWT verification error' });
    res.clearCookie('token');
  }
}

module.exports = auth;
