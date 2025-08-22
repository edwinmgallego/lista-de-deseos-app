const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  addToWishlist,
  getWishlist,
  updateWishlist,
  deleteFromWishlist,
  getWishlistHistory,
} = require("../controllers/wishlistController");

router.post("/", auth, addToWishlist); // Agregar producto
router.get("/", auth, getWishlist); // Listar wishlist
router.put("/:id", auth, updateWishlist); // Actualizar cantidad
router.delete("/:id", auth, deleteFromWishlist); // Eliminar producto
router.get("/history", auth, getWishlistHistory); // Ver historial

module.exports = router;
