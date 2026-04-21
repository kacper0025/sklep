const express = require('express');
const router = express.Router();
const controllers = require('../controllers/auth_controller');

router.get('/login', (req, res) => res.render('login'));
router.get('/register', (req, res) => res.render('register'));

router.post('/register', controllers.postRegister)

router.post('/login', controllers.postLogin)

router.get('/logout', controllers.postLogout)

module.exports = router;