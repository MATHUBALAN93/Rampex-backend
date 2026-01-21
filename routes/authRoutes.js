const express=require('express');
const router=express.Router();
const middleware=require('../middleware/authMiddle');
const auth=require('../controllers/auth.Controllers');

router.post('/register',auth.register);
router.post('/login',auth.login);
router.get('/logout',middleware,auth.logout);
module.exports=router;
