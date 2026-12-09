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
  const { id } = req.params;

  Song.findByPk(id)
    .then((data) => {
      if (data) {
        res.status(200).json(data);
      } else {
        res.status(404).json({ message: "Song not found" });
      }
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erro ao buscar a música com id=" + id
      });
    });
};






export const create = (req, res) => {
  if (!req.body.title) {
    return res.status(400).json({
      message: "O título é obrigatório."
    });
  }

  const song = {
    title: req.body.title,
    artists: req.body.artists,
    albumId: req.body.albumId,
    favorite: req.body.favorite
  };

  Song.create(song)
    .then((data) => {
      res.status(200).json(data);
    })
    .catch((err) => {
      res.status(500).json({
        message: err.message || "Erro ao cadastrar a música."
      });
    });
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


