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
  const { id } = req.params;

  Album.findByPk(id)
    .then((data) => {
      if (data) {
        res.status(200).json(data);
      } else {
        res.status(404).json({ message: "Album not found" });
      }
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erro ao buscar o álbum com id=" + id
      });
    });
};




export const create = (req, res) => {
  if (!req.body.name) {
    return res.status(400).json({
      message: "O nome do álbum é obrigatório."
    });
  }

  const album = {
    name: req.body.name,
    artists: req.body.artists,
    year: req.body.year
  };




  Album.create(album)
    .then((data) => {
      res.status(200).json(data);
    })
    .catch((err) => {
      if (err.name === "SequelizeUniqueConstraintError") {
        return res.status(409).json({
          message: "Já existe um álbum com esse nome."
        });
      }
      res.status(500).json({
        message: err.message || "Erro ao cadastrar o álbum."
      });
    });
};



export const update = (req, res) => {
  const { id } = req.params;
  const { name, artists, year } = req.body;

  Album.findByPk(id)
    .then((album) => {
      if (!album) {
        return res.status(404).json({ message: "Album not found" });
      }

      return album
        .update({ name, artists, year })
        .then((data) => res.status(200).json(data));
    })
    .catch((err) => {
      if (err.name === "SequelizeUniqueConstraintError") {
        return res.status(409).json({
          message: "Já existe um álbum com esse nome."
        });
      }
      res.status(500).json({
        message: "Erro ao atualizar o álbum com id=" + id
      });
    });
};





export const remove = (req, res) => {
  const { id } = req.params;

  Album.destroy({ where: { id } })
    .then((num) => {
      if (num === 1) {
        res.sendStatus(200);
      } else {
        res.status(404).json({ message: "Album not found" });
      }
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erro ao remover o álbum com id=" + id
      });
    });
};