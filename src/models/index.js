import { Sequelize } from "sequelize";
import dbConfig from "../config/database.js";

import songModel from "./song.model.js";

const sequelize = new Sequelize({
  dialect: dbConfig.dialect,
  storage: dbConfig.storage,
  logging: dbConfig.logging
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.songs = songModel(sequelize, Sequelize);

export default db;