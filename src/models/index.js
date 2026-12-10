import { Sequelize } from "sequelize";
import dbConfig from "../config/database.js";

import songModel from "./song.model.js";
import albumModel from "./album.model.js";

const sequelize = new Sequelize({
  dialect: dbConfig.dialect,
  storage: dbConfig.storage,
  logging: dbConfig.logging
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.songs = songModel(sequelize, Sequelize);
db.albums = albumModel(sequelize, Sequelize);

export default db;