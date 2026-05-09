const Order = require('../model/Order');

const getAllOrders = async (req, res) => {
    const orders = await Order.find();
    if (!orders) return res.status(204).json({ 'message': 'No Orders found.' });
    res.json(orders);
}

const createNewOrder = async (req, res) => {

    if (
        !req?.body?.nom || 
        !req?.body?.prenom || 
        !req?.body?.telephone || 
        !req?.body?.email || 
        !req?.body?.codePostal || 
        !req?.body?.ville || 
        !req?.body?.rue || 
        !req?.body?.Order || 
        !req?.body?.orderSum
    ) {
        return res.status(400).json({ 'message': 'All order details are required' });
    }

    try {
        const result = await Order.create({
            nom: req.body.nom,
            prenom: req.body.prenom,
            telephone: req.body.telephone,
            email: req.body.email,
            codePostal: req.body.codePostal,
            ville: req.body.ville,
            rue: req.body.rue,
            status: req.body.status,
            Order: req.body.Order,
            orderSum: req.body.orderSum
        });

        res.status(201).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
    
}

const updateOrder = async (req, res) => {
    if (!req?.body?._id) {
        return res.status(400).json({ 'message': 'ID parameter i-s required.' });
    }

    const order = await Order.findOne({ _id: req.body._id }).exec();
    if (!order) {
        return res.status(204).json({ "message": `No Order matches ID ${req.body._id}.` });
    }

    if (req.body?.nom) order.nom = req.body.nom;
    if (req.body?.prenom) order.prenom = req.body.prenom;
    if (req.body?.telephone) order.telephone = req.body.telephone;
    if (req.body?.email) order.email = req.body.email;
    if (req.body?.codePostal) order.codePostal = req.body.codePostal;
    if (req.body?.ville) order.ville = req.body.ville;
    if (req.body?.rue) order.rue = req.body.rue;
    if (req.body?.status) order.status = req.body.status;
    if (req.body?.Order) order.Order = req.body.Order;
    if (req.body?.orderSum) order.orderSum = req.body.orderSum;

    const result = await order.save();
    res.json(result);
}

const deleteOrder = async (req, res) => {
    if (!req?.body?.id) return res.status(400).json({ 'message': 'Order ID required.' });

    const order = await Order.findOne({ _id: req.body.id }).exec();
    if (!order) {
        return res.status(204).json({ "message": `No Order matches ID ${req.body.id}.` });
    }

    const result = await Order.deleteOne({ _id: req.body.id });
    res.json(result);
}

const getOrder = async (req, res) => {
    if (!req?.params?.id) return res.status(400).json({ 'message': 'Order ID required.' });

    const order = await Order.findOne({ _id: req.params.id }).exec();
    if (!order) {
        return res.status(204).json({ "message": `No Order matches ID ${req.params.id}.` });
    }
    res.json(order);
}

module.exports = {
    getAllOrders,
    createNewOrder,
    updateOrder,
    deleteOrder,
    getOrder
}
