export default (sequelize, DataTypes) => {
  const Song = sequelize.define("song", {
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    artists: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: []
    },
    albumId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    favorite: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }
  });

  return Song;
};