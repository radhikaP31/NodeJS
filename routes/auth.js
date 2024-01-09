const express = require('express');
const router = express.Router();
const { query, validationResult, body } = require('express-validator');
const multer  = require('multer')
const app = express();

var user = {'id':1, 'name': 'Radhika', 'password': '123456'};
router.get('/',(req, res, next) => {
    res.render('login');
});
router.post('/validate',(req, res, next) => {
    if(!req.body.id || !req.body.password){
        res.render('login', {message: "Please enter both username and password"});
     } else {
        if(user.name === req.body.id && user.password === req.body.password){
            res.send('Hello! Welcome to board...');
        }
        res.render('login', {message: "Invalid credentials!"});
     }
});

module.exports = router;