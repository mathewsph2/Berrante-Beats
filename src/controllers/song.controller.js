import songs from "../models/song.model.js";

export const findAll = (req, res) => {
  res.statusCode = 200;
  res.json(songs);
};


export const findOne = (req, res) => {
  // 1º: o id é um número? Se não for, a culpa é de quem pediu → 400
  if (isNaN(req.params.id)) {
    return res.sendStatus(400);
  }

  // 2º: o id é válido, então procura a música (o seu código, sem mudar nada)
  const song = songs.find((song) => song.id === parseInt(req.params.id));
  if (!song) {
    res.statusCode = 404;
    res.json({ message: "Song not found" });
  } else {
    res.statusCode = 200;
    res.json(song);
  }
};

