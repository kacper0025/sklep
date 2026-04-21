const User = require('../models/User');
const bcrypt = require('bcrypt');

async function postRegister(req, res) {
    const { username, password, role } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    await User.create({ username, password: hashed, role });
    res.redirect('/login');
}

async function postLogin(req, res) {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (user && await bcrypt.compare(password, user.password)) {
        req.session.userId = user._id;
        req.session.role = user.role;
        req.session.username = user.username;
        return user.role === 'sprzedawca' ? res.redirect('/seller/dashboard') : res.redirect('/client/dashboard');
    }
    res.send("Błędne dane logowania.");
}

async function postLogout(req, res) {
    req.session.destroy();
    res.redirect('/login');
}

module.exports = {postLogout, postLogin, postRegister}