const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const dimensionSchema = new Schema({
    dim: {
        type: String,
        required: true
    },
    prix: {
        type: Number,
        required: true
    }
});

const productSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: String,
        required: true
    },
    plan: {
        type: String, 
        required: true
    },
    dim: [dimensionSchema],
    popularitee: {
        type: String,
        required: true
    },
    note_moyenne: {
        type: Number,
        required: true
    },
    createdAt: {
        type: Date,
        required: true
    },
    image: {
        type: String, 
        required: true
    },
    chategory: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model('Product', productSchema);
