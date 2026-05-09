const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const PurchasedItemSchema = new Schema({
    img: { type: String, required: true },
    Name: { type: String, required: true },
    Prix: { type: Number, required: true }, 
    dimension: { type: String, required: true },
    Num: { type: Number, required: true }
});

const OrderSchema = new Schema({
    nom: { type: String, required: true },
    prenom: { type: String, required: true },
    telephone: { type: String, required: true },
    email: { type: String, required: true },
    codePostal: { type: String, required: true },
    ville: { type: String, required: true },
    rue: { type: String, required: true },
    status: { 
        type: String, 
        enum: ['Confirmed', 'Delivered', 'Not Confirmed'], 
        default: 'Not Confirmed' 
    },
    Order: [PurchasedItemSchema],
    orderSum: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', OrderSchema);
