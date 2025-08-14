let express = require('express');
let router = express.Router();
let adminController = require('../controllers/admincontroller');

// Admin login route
router.post('/login', adminController.loginAdmin);

//User Register route
router.post('/userregister',adminController.UserRegister);

//user login route
router.post('/userlogin',adminController.UserLogin);

//Recuiter Register route
router.post('/recuiterregister', adminController.RecuiterRegister);

// Recuiter login route
 router.post('/recuiterlogin', adminController.RecuiterLogin);

module.exports = router;