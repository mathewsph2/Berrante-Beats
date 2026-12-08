import songs from "../models/song.model.js";

export const findAll = (req, res) => {
  res.statusCode = 200;
  res.json(songs);
};


export const findOne = (req, res) => {
  const song = songs.find((song) => song.id === req.params.id);
  if (!song) {
    res.statusCode = 404;
    res.json({ message: "Song not found" });
  } else {
    res.statusCode = 200;
    res.json(song);
  }
};

