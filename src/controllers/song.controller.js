import songs from "../models/song.model.js";

export const findAll = (req, res) => {
  res.statusCode = 200;
  res.json(songs);
};