const Product = require("../models/product.model");

exports.listAll = (req, res) => {
  Product.getAll((err, rows) => {
    res.json(rows);
  });
};

exports.getById = (req, res) => {
  Product.getById(req.params.id, (err, product) => {
    if (!product) {
      return res.status(404).json({ message: "Produto não encontrado" });
    }
    res.json(product);
  });
};

exports.getByCategory = (req, res) => {
  Product.getByCategory(req.params.category, (err, rows) => {
    res.json(rows);
  });
};

exports.getByPrice = (req, res) => {
  Product.getByPrice(req.query.max, (err, rows) => {
    res.json(rows);
  });
};
