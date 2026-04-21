const Product = require('../models/Product');

async function postDelete(req, res) {
    await Product.findOneAndDelete({ _id: req.params.id, sellerId: req.session.userId });
    res.redirect('/seller/dashboard');
};

async function postAdd(req, res) {
    const { name, price, description } = req.body;
    await Product.create({ name, price, description, sellerId: req.session.userId });
    res.redirect('/seller/dashboard');
};

async function postDashboard(req, res) {
    const products = await Product.find({ sellerId: req.session.userId });
    res.render('seller/dashboard', { products });
};


module.exports = {postDelete, postAdd, postDashboard};