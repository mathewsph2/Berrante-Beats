import db from "../models/index.js";

const Song = db.songs;

export const findAll = (req, res) => {
  Song.findAll()
    .then((data) => {
      res.status(200).json(data);
    })
    .catch((err) => {
      res.status(500).json({
        message: err.message || "Erro ao buscar as músicas."
      });
    });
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



export const create = (req, res) => {
  const { id, title, artists, albumId, favorite } = req.body;

  songs.push({
    id,
    title,
    artists,
    albumId,
    favorite
  });

  res.sendStatus(200);
};




export const remove = (req, res) => {
  const { id } = req.params;
  const index = songs.findIndex((song) => song.id === id);

  if (index === -1) {
    res.statusCode = 404;
    res.json({ message: "Song not found" });
  } else {
    songs.splice(index, 1);
    res.sendStatus(200);
  }
};




export const update = (req, res) => {
  const { id } = req.params;
  const song = songs.find((song) => song.id === id);

  if (!song) {
    res.statusCode = 404;
    res.json({ message: "Song not found" });
  } else {
    const { title, artists, albumId, favorite } = req.body;

    if (title !== undefined) {
      song.title = title;
    }
    if (artists !== undefined) {
      song.artists = artists;
    }
    if (albumId !== undefined) {
      song.albumId = albumId;
    }
    if (favorite !== undefined) {
      song.favorite = favorite;
    }

    res.sendStatus(200);
  }
};


