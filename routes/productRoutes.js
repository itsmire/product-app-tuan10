const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const multer = require("multer");

const upload = multer({ storage: multer.memoryStorage() });

router.get("/", productController.getAllProducts);

router.get("/add", (req, res) => {
    res.render("products/add");
});

router.post("/add", upload.single("image"), productController.addProduct);

router.get("/edit/:id", productController.showEditForm);

router.post("/update/:id", upload.single("image"), productController.updateProduct);

router.get("/delete/:id", productController.deleteProduct);

router.get("/search", productController.searchProduct);

module.exports = router;