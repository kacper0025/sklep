const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
    name: String,
    description: String,
    price: Number,
    sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    reviews: [{
        username: String,
        rating: Number,
        comment: String
    }],
    likes: { type: Number, default: 0 }
});
module.exports = mongoose.model('Product', productSchema);