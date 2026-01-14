const db = require("../database/db");

exports.getAll = (callback) => {
  db.all("SELECT * FROM products", callback);
};

exports.getById = (id, callback) => {
  db.get("SELECT * FROM products WHERE id = ?", [id], callback);
};

exports.getByCategory = (category, callback) => {
  db.all("SELECT * FROM products WHERE category = ?", [category], callback);
};

exports.getByPrice = (maxPrice, callback) => {
  db.all("SELECT * FROM products WHERE price <= ?", [maxPrice], callback);
};
