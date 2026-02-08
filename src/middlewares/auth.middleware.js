const jwt = require('jsonwebtoken');

async function authArtist (req, res, next) {

  const token = req.cookies.token;

  if(!token) {
    return res.status(401).json({
      message: 'Unauthorized Token'
    })
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    if (decoded.role !== "artist") {
      return res.status(403).json({
        message: "You do not have permission to access this resource",
      })
    }
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({
      message: 'Unauthorized Request Error'
    })
  }
}

async function authUser (req, res, next) {

  const token = req.cookies.token;

  if(!token) {
    return res.status(401).json({
      message: 'Unauthorized Token'
    })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    if(decoded.role !== "user" && decoded.role !== "artist") {
      return res.status(403).json({
        message: "You do not have permission to access this resource",
      })
    }
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({
      message: 'Unauthorized Request Error'
    })
  }
}

module.exports = {authArtist, authUser};