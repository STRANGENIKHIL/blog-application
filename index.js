const express = require('express');
const path = require('path');
const app = express();
const PORT = 8000;
const userRoute = require('./routes/user');
const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/blogify').then(e=> console.log('MongoDB connected'));

app.set('view engine','ejs');
app.set('views', path.resolve('./views'));
app.use(express.urlencoded({ extended: false }));

// Serve Bootstrap files from node_modules
app.use('/bootstrap', express.static(path.resolve('./node_modules/bootstrap/dist')));
app.use('/user', userRoute);

app.get('/',(req,res)=>{
    res.render('home');
});

app.listen(PORT, () => {
    console.log(`Server started at PORT ${PORT}`);
});
