const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Wishlist = require("./Wishlist");

const WishlistHistory = sequelize.define("WishlistHistory", {
  action: { type: DataTypes.STRING, allowNull: false },
  date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
});

Wishlist.hasMany(WishlistHistory, { foreignKey: "wishlistId" });
WishlistHistory.belongsTo(Wishlist, { foreignKey: "wishlistId" });

module.exports = WishlistHistory;
