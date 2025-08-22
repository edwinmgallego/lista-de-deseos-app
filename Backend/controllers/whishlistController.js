const Wishlist = require("../models/Wishlist");
const WishlistHistory = require("../models/WishlistHistory");
const Product = require("../models/Product");

// 📌 Agregar producto a la wishlist
exports.addToWishlist = async (req, res) => {
  const { productId, quantity } = req.body;
  const userId = req.user.id;

  try {
    // Verificar si el producto existe
    const product = await Product.findByPk(productId);
    if (!product)
      return res.status(404).json({ message: "Producto no encontrado" });

    // Crear o actualizar en wishlist
    let wishlistItem = await Wishlist.findOne({ where: { userId, productId } });

    if (wishlistItem) {
      wishlistItem.quantity += quantity;
      await wishlistItem.save();
      await WishlistHistory.create({
        wishlistId: wishlistItem.id,
        action: "updated",
      });
    } else {
      wishlistItem = await Wishlist.create({ userId, productId, quantity });
      await WishlistHistory.create({
        wishlistId: wishlistItem.id,
        action: "added",
      });
    }

    res.json({
      message: "Producto agregado/actualizado en wishlist",
      wishlistItem,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Obtener wishlist del usuario con verificación de stock
exports.getWishlist = async (req, res) => {
  const userId = req.user.id;

  try {
    const wishlist = await Wishlist.findAll({
      where: { userId },
      include: [{ model: Product }],
    });

    // Verificar stock y marcar notificaciones
    const wishlistWithStockInfo = wishlist.map((item) => {
      let outOfStock = false;
      if (item.Product.stock <= 0) {
        outOfStock = true;
      }
      return {
        id: item.id,
        product: item.Product.name,
        price: item.Product.price,
        quantity: item.quantity,
        stock: item.Product.stock,
        outOfStock,
      };
    });

    res.json(wishlistWithStockInfo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Actualizar cantidad de un producto en wishlist
exports.updateWishlist = async (req, res) => {
  const { id } = req.params; // ID de wishlist
  const { quantity } = req.body;
  const userId = req.user.id;

  try {
    const wishlistItem = await Wishlist.findOne({ where: { id, userId } });
    if (!wishlistItem)
      return res
        .status(404)
        .json({ message: "Producto no encontrado en wishlist" });

    wishlistItem.quantity = quantity;
    await wishlistItem.save();
    await WishlistHistory.create({
      wishlistId: wishlistItem.id,
      action: "updated",
    });

    res.json({ message: "Cantidad actualizada", wishlistItem });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Eliminar producto de wishlist
exports.deleteFromWishlist = async (req, res) => {
  const { id } = req.params; // ID de wishlist
  const userId = req.user.id;

  try {
    const wishlistItem = await Wishlist.findOne({ where: { id, userId } });
    if (!wishlistItem)
      return res
        .status(404)
        .json({ message: "Producto no encontrado en wishlist" });

    await WishlistHistory.create({
      wishlistId: wishlistItem.id,
      action: "deleted",
    });
    await wishlistItem.destroy();

    res.json({ message: "Producto eliminado de wishlist" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Obtener historial de acciones en wishlist
exports.getWishlistHistory = async (req, res) => {
  const userId = req.user.id;

  try {
    const wishlist = await Wishlist.findAll({ where: { userId } });
    const wishlistIds = wishlist.map((item) => item.id);

    const history = await WishlistHistory.findAll({
      where: { wishlistId: wishlistIds },
    });

    res.json(history);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
