const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const User = sequelize.define("User", {
  name: {
    type: DataTypes.STRING(80),
    allowNull: false,
    validate: {
      len: { args: [3, 80], msg: "Name must be 3-80 chars" }
    }
  },
  email: {
    type: DataTypes.STRING(120),
    allowNull: false,
    unique: true,
    validate: { isEmail: true }
  },
  password: {
    type: DataTypes.STRING(120),
    allowNull: false
  },
  address: {
    type: DataTypes.STRING(200),
    allowNull: true
  },
  role: {
    type: DataTypes.ENUM("admin", "user", "storeOwner"),
    defaultValue: "user"
  }
});

module.exports = User;
