const AWS = require("aws-sdk");
const Product = require("../models/productModel");

const s3 = new AWS.S3();
const bucketName = process.env.S3_BUCKET;

// LIST
exports.getAllProducts = async(req, res) => {

    const products = await Product.getAllProducts();
    res.render("products/list", { products });

};

// ADD
exports.addProduct = async(req, res) => {

    const { ID, name, price, quantity } = req.body;

    let imageUrl = "";

    if (req.file) {

        const fileName = Date.now() + "_" + req.file.originalname;

        const params = {
            Bucket: bucketName,
            Key: fileName,
            Body: req.file.buffer,
            ContentType: req.file.mimetype
        };

        const upload = await s3.upload(params).promise();
        imageUrl = upload.Location;
    }

    const product = {
        ID,
        name,
        price,
        quantity,
        image: imageUrl
    };

    await Product.addProduct(product);

    res.redirect("/");
};

// SHOW EDIT
exports.showEditForm = async(req, res) => {

    const id = req.params.id;
    const product = await Product.getProductById(id);

    res.render("products/edit", { product });

};

// UPDATE
exports.updateProduct = async(req, res) => {

    const id = req.params.id;
    const { name, price, quantity } = req.body;

    const oldProduct = await Product.getProductById(id);

    let imageUrl = oldProduct.image;

    if (req.file) {

        const fileName = Date.now() + "_" + req.file.originalname;

        const params = {
            Bucket: bucketName,
            Key: fileName,
            Body: req.file.buffer,
            ContentType: req.file.mimetype
        };

        const upload = await s3.upload(params).promise();
        imageUrl = upload.Location;
    }

    const product = {
        ID: id,
        name,
        price,
        quantity,
        image: imageUrl
    };

    await Product.updateProduct(product);

    res.redirect("/");
};

// DELETE
exports.deleteProduct = async(req, res) => {

    const id = req.params.id;

    const product = await Product.getProductById(id);

    if (product.image) {

        const key = product.image.split("/").pop();

        const params = {
            Bucket: bucketName,
            Key: key
        };

        await s3.deleteObject(params).promise();
    }

    await Product.deleteProduct(id);

    res.redirect("/");
};

// SEARCH
exports.searchProduct = async(req, res) => {

    const keyword = req.query.keyword;

    const products = await Product.searchProduct(keyword);

    res.render("products/list", { products });

};