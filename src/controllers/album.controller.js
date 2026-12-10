import db from "../models/index.js";

const Album = db.albums;


export const findAll = (req, res) => {
  Album.findAll()
    .then((data) => {
      res.status(200).json(data);
    })
    .catch((err) => {
      res.status(500).json({
        message: err.message || "Erro ao buscar os álbuns."
      });
    });
};



export const findOne = (req, res) => {
  const album = albums.find((album) => album.id === req.params.id);
  if (!album) {
    res.statusCode = 404;
    res.json({ message: "Album not found" });
  } else {
    res.statusCode = 200;
    res.json(album);
  }
};

export const create = (req, res) => {
  const { id, name, artists, year } = req.body;

  albums.push({
    id,
    name,
    artists,
    year
  });

  res.sendStatus(200);
};

export const update = (req, res) => {
  const { id } = req.params;
  const album = albums.find((album) => album.id === id);

  if (!album) {
    res.statusCode = 404;
    res.json({ message: "Album not found" });
  } else {
    const { name, artists, year } = req.body;

    if (name !== undefined) {
      album.name = name;
    }
    if (artists !== undefined) {
      album.artists = artists;
    }
    if (year !== undefined) {
      album.year = year;
    }

    res.sendStatus(200);
  }
};

export const remove = (req, res) => {
  const { id } = req.params;
  const index = albums.findIndex((album) => album.id === id);

  if (index === -1) {
    res.statusCode = 404;
    res.json({ message: "Album not found" });
  } else {
    albums.splice(index, 1);
    res.sendStatus(200);
  }
};