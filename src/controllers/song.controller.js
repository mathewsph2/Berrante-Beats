import db from "../models/index.js";

const Song = db.songs;
const Op = db.Sequelize.Op;




export const findAll = (req, res) => {
  const { title } = req.query;                                              
  const condition = title ? { title: { [Op.like]: `%${title}%` } } : null;

  Song.findAll({ where: condition })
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

  Song.destroy({ where: { id } })
    .then((num) => {
      if (num === 1) {
        res.sendStatus(200);
      } else {
        res.status(404).json({ message: "Song not found" });
      }
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erro ao remover a música com id=" + id
      });
    });
};



export const update = (req, res) => {
  const { id } = req.params;
  const { title, artists, albumId, favorite } = req.body;

  Song.findByPk(id)
    .then((song) => {
      if (!song) {
        return res.status(404).json({ message: "Song not found" });
      }

      return song
        .update({ title, artists, albumId, favorite })
        .then((data) => res.status(200).json(data));
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erro ao atualizar a música com id=" + id
      });
    });
};





export const findAllFavorites = (req, res) => {
  Song.findAll({ where: { favorite: true } })
    .then((data) => {
      res.status(200).json(data);
    })
    .catch((err) => {
      res.status(500).json({
        message: err.message || "Erro ao buscar as músicas favoritas."
      });
    });
};




export const removeAll = (req, res) => {
  Song.destroy({ where: {} })
    .then((nums) => {
      res.status(200).json({ message: `${nums} músicas foram removidas.` });
    })
    .catch((err) => {
      res.status(500).json({
        message: err.message || "Erro ao remover todas as músicas."
      });
    });
};


