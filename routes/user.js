const {Router} = require('express');
const User = require('../models/user')

const router = Router();

router.get('/signin',(req,res)=>{
    return res.render('signin');
});

router.get('/signup',(req,res)=>{
    return res.render('signup');
});

router.post('/signup', async (req,res)=>{
    const {email,password,fullName} = req.body;
    await User.create({
        fullName,
        email,
        password,
    });

    return res.redirect('/');
});

router.post('/signin', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.matchPassword(email, password);
        return res.redirect('/');
    } catch (error) {
        return res.render('signin', {
            error: 'Incorrect Email or Password'
        });
    }
});

module.exports = router;
