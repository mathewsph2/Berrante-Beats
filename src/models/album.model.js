export default (sequelize, DataTypes) => {
  const Album = sequelize.define("album", {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    artists: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: []
    },
    year: {
      type: DataTypes.INTEGER,
      allowNull: true
    }
  });

  return Album;
};