const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
require('dotenv').config();

const app = express();
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(session({
    secret: 'secret_key',
    resave: false,
    saveUninitialized: false
}));

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/aukcja_db');

app.use((req, res, next) => {
    res.locals.username = req.session.username;
    next();
});

app.use('/', require('./routes/auth'));
app.use('/', require('./routes/client'));
app.use('/', require('./routes/seller'));

app.get('/', (req, res) => res.redirect('/login'));

app.listen(3000, () => console.log("Serwer aukcyjny: http://localhost:3000"));