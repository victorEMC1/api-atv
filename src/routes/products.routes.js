const express = require("express");
const controller = require("../controllers/products.controller");

const router = express.Router();

router.get("/", controller.listAll);
router.get("/:id", controller.getById);
router.get("/category/:category", controller.getByCategory);
router.get("/price/search", controller.getByPrice);

module.exports = router;
