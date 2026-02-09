function authMiddleware(req, res, next) {
  if (req.session && req.session.email) {
    return next();
  } else {
    return res.redirect("/innlogging");
  }
}

module.exports = authMiddleware;
