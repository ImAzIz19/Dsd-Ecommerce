const Product = require('../model/Product');

const getAllProducts = async (req, res) => {
    const products = await Product.find();
    if (!products) return res.status(204).json({ 'message': 'No Products found.' });
    res.json(products);
}

const createNewProduct = async (req, res) => {
    if (!req?.body?.name || !req?.body?.price || !req?.body?.popularitee || !req?.body?.note_moyenne || !req?.body?.createdAt || !req?.body?.image || !req?.body?.chategory || !req?.body?.plan || !req?.body?.dimensions) {
        return res.status(400).json({ 'message': 'All info are required' });
    }

    try {
        const result = await Product.create({
            name: req.body.name,
            price: req.body.price,
            popularitee: req.body.popularitee,
            note_moyenne: req.body.note_moyenne,
            createdAt: req.body.createdAt,
            image: req.body.image,
            chategory: req.body.chategory,
            plan: req.body.plan,
            dimensions: req.body.dimensions
        });

        res.status(201).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
}

const updateProduct = async (req, res) => {
    console.log(req.body)
    if (!req?.body?._id) {
        return res.status(400).json({ 'message': 'ID parameter is required.' });
    }

    const product = await Product.findOne({ _id: req.body._id }).exec();
    if (!product) {
        return res.status(204).json({ "message": `No Product matches ID ${req.body.id}.` });
    }

    if (req.body?.name) product.name = req.body.name;
    if (req.body?.price) product.price = req.body.price;
    if (req.body?.popularitee) product.popularitee = req.body.popularitee;
    if (req.body?.note_moyenne) product.note_moyenne = req.body.note_moyenne;
    if (req.body?.createdAt) product.createdAt = req.body.createdAt;
    if (req.body?.image) product.image = req.body.image;
    if (req.body?.chategory) product.chategory = req.body.chategory;
    if (req.body?.plan) product.plan = req.body.plan;
    if (req.body?.dimensions) product.dimensions = req.body.dimensions;

    const result = await product.save();
    res.json(result);
}

const deleteProduct = async (req, res) => {
    if (!req?.body?.id) return res.status(400).json({ 'message': 'Product ID required.' });

    const product = await Product.findOne({ _id: req.body.id }).exec();
    if (!product) {
        return res.status(204).json({ "message": `No Product matches ID ${req.body.id}.` });
    }

    const result = await Product.deleteOne({_id: req.body.id}); 
    res.json(result);
}

const getProduct = async (req, res) => {
    if (!req?.params?.id) return res.status(400).json({ 'message': 'Product ID required.' });

    const product = await Product.findOne({ _id: req.params.id }).exec();
    if (!product) {
        return res.status(204).json({ "message": `No Product matches ID ${req.params.id}.` });
    }
    res.json(product);
}
const getProductByName = async (req, res) => {
    if (!req?.params?.name) return res.status(400).json({ 'message': 'Product name required.' });

    const product = await Product.findOne({ name: req.params.name }).exec();
    if (!product) {
        return res.status(204).json({ "message": `No Product matches name ${req.params.name}.` });
    }
    res.json(product);
}
module.exports = {
    getAllProducts,
    createNewProduct,
    updateProduct,
    deleteProduct,
    getProduct,
    getProductByName
}
