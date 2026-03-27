const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET;

function auth(req, res, next) {
  const token = req.cookies.token;

  try {
    verifiedResult = jwt.verify(token, JWT_SECRET);
    req.user = {
      email: verifiedResult.email,
    };
    next();
  } catch (error) {
    res.send({ error: error.message || 'JWT verification error' });
    res.redirect('/login');
  }
}

module.exports = auth;
