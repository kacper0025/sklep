const express = require('express');
const router = express.Router();
const controllers = require('../controllers/seller_controler');

const auth = (req, res, next) => req.session.role === 'sprzedawca' ? next() : res.status(403).send("Brak uprawnień sprzedawcy");

router.get('/seller/dashboard', auth, controllers.postDashboard )

router.post('/seller/add', auth, controllers.postAdd)

router.post('/seller/delete/:id', auth, controllers.postDelete);

module.exports = router;