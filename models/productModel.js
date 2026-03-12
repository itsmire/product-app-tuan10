const AWS = require("aws-sdk");

const dynamoDB = new AWS.DynamoDB.DocumentClient();
const tableName = "Products";

// Lấy tất cả sản phẩm
exports.getAllProducts = async() => {

    const params = {
        TableName: tableName
    };

    const data = await dynamoDB.scan(params).promise();
    return data.Items;
};

// Lấy sản phẩm theo ID
exports.getProductById = async(id) => {

    const params = {
        TableName: tableName,
        Key: { ID: id }
    };

    const data = await dynamoDB.get(params).promise();
    return data.Item;
};

// Thêm sản phẩm
exports.addProduct = async(product) => {

    const params = {
        TableName: tableName,
        Item: product
    };

    await dynamoDB.put(params).promise();
};

// Cập nhật sản phẩm
exports.updateProduct = async(product) => {

    const params = {
        TableName: tableName,
        Item: product
    };

    await dynamoDB.put(params).promise();
};

// Xóa sản phẩm
exports.deleteProduct = async(id) => {

    const params = {
        TableName: tableName,
        Key: { ID: id }
    };

    await dynamoDB.delete(params).promise();
};

// Tìm kiếm
exports.searchProduct = async(keyword) => {

    const params = {
        TableName: tableName,
        FilterExpression: "contains(#name, :keyword)",
        ExpressionAttributeNames: {
            "#name": "name"
        },
        ExpressionAttributeValues: {
            ":keyword": keyword
        }
    };

    const data = await dynamoDB.scan(params).promise();
    return data.Items;
};