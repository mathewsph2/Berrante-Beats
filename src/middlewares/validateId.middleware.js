export const validateId = (req, res, next) => {
  if (isNaN(req.params.id)) {
    return res.sendStatus(400);
  }

  req.params.id = parseInt(req.params.id);
  next();
};