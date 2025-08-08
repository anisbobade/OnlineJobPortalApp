let express = require('express');
let router = express.Router();
let adminController = require('../controllers/admincontroller');

// Admin login route
router.post('/login', adminController.loginAdmin);

//User Register route
router.post('/register',adminController.UserRegister);

//user login route
router.post('/userlogin',adminController.UserLogin);

module.exports = router;