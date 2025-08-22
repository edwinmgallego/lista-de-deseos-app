const sequelize = require("./config/db");
const Product = require("./models/Product");

const productsData = [
  { name: "Laptop Lenovo IdeaPad 3", price: 1800000, stock: 5 },
  { name: "Mouse Inalámbrico Logitech", price: 90000, stock: 10 },
  { name: "Teclado Mecánico Redragon", price: 250000, stock: 7 },
  { name: 'Monitor Samsung 24"', price: 650000, stock: 4 },
  { name: "Audífonos Gamer HyperX", price: 320000, stock: 8 },
  { name: "Silla Gamer Cougar", price: 950000, stock: 2 },
  { name: "Disco SSD Kingston 480GB", price: 280000, stock: 6 },
  { name: "Memoria RAM Corsair 8GB", price: 190000, stock: 12 },
  { name: "Cámara Web Logitech C920", price: 370000, stock: 3 },
  { name: "Fuente de Poder EVGA 600W", price: 220000, stock: 5 },
];

async function seedProducts() {
  try {
    await sequelize.sync();
    await Product.bulkCreate(productsData);
    console.log("✅ Productos insertados correctamente");
    process.exit();
  } catch (error) {
    console.error("❌ Error insertando productos:", error);
    process.exit(1);
  }
}

seedProducts();
