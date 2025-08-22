const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Store = sequelize.define("Store", {
  name: {
    type: DataTypes.STRING(120),
    allowNull: false
  },
  email: {
    type: DataTypes.STRING(120),
    allowNull: true,
    validate: { isEmail: true }
  },
  address: {
    type: DataTypes.STRING(200),
    allowNull: true
  }
});

module.exports = Store;
