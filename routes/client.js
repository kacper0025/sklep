const express = require('express');
const router = express.Router();
const controllers = require('../controllers/client_controller');

const isClient = (req, res, next) => {
    if (req.session.userId && req.session.role === 'klient') {
        return next();
    }
    res.status(403).send("Brak uprawnień klienta - wyloguj się i zaloguj ponownie jako KLIENT.");
};

router.get('/client/dashboard', isClient, controllers.postDashboard)

router.get('/client/product/:id', isClient, controllers.postProduct)

router.post('/client/cart/add/:id', isClient, controllers.postAddToCart)

router.get('/client/cart', isClient, controllers.postCart)

router.post('/client/cart/remove/:id', isClient, controllers.postRemove)

router.post('/client/product/:id/review', isClient, controllers.postReview)

module.exports = router;