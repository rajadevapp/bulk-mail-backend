const express = require('express');
const router = express.Router();

const {register,login,profile} = require('../controllers/authController');
const{fromMailList,fromMailSave, bulkMailList, bulkMailSave, getCurrentFromMail} = require('../controllers/mailController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/register', register);
router.post('/login', login);

// Protected route
router.get('/profile', authMiddleware, profile);

router.get('/from-mail', fromMailList);
router.get('/get-from-mail',authMiddleware, getCurrentFromMail);
router.post('/from-mail/save',authMiddleware,fromMailSave);

router.get('/bulk-mail',authMiddleware,bulkMailList);
router.post('/bulk-mail/save',authMiddleware,bulkMailSave);

module.exports = router;