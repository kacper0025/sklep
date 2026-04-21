const Product = require('../models/Product');
const User = require('../models/User'); 

async function postDashboard(req, res) {
    try {
        const products = await Product.find();
        res.render('client/dashboard', { products, username: req.session.username });
    } catch (err) {
        res.status(500).send("Błąd serwera");
    }
}

async function postProduct(req, res) {
    try {
        const product = await Product.findById(req.params.id).populate('sellerId');
        res.render('client/product-details', { product });
    } catch (err) {
        res.status(404).send("Nie znaleziono produktu");
    }
}

async function postAddToCart(req, res) {
    try {
            await User.findByIdAndUpdate(req.session.userId, {
                $push: { cart: req.params.id }
            });
            res.redirect('/client/dashboard');
        } catch (err) {
            console.error(err);
            res.status(500).send("Błąd podczas dodawania do koszyka.");
        }
}


async function postCart(req, res) {
     try {
        const user = await User.findById(req.session.userId).populate('cart');
        res.render('client/cart', { cart: user.cart });
    } catch (err) {
        res.status(500).send("Nie można załadować koszyka");
    }
}

async function postRemove(req, res) {
    try {
            await User.findByIdAndUpdate(req.session.userId, {
                $pull: { cart: req.params.id }
            });
            res.redirect('/client/cart');
        } catch (err) {
            res.status(500).send("Błąd podczas usuwania");
        }
}


async function postReview(req, res) {
    try {
        const { rating, comment } = req.body;
        const product = await Product.findById(req.params.id);
        product.reviews.push({ 
            username: req.session.username, 
            rating: parseInt(rating), 
            comment 
        });
        await product.save();
        res.redirect('/client/product/' + req.params.id);
    } catch (err) {
        res.status(500).send("Błąd podczas dodawania opinii");
    }
}

module.exports = {postReview, postRemove, postCart, postAddToCart, postProduct, postDashboard};