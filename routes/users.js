var express = require('express');
var router = express.Router();
const User  = require('../models/userModel');
const { query, validationResult, body } = require('express-validator');
/* const { MongoClient } = require('mongodb');

// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

const dbName = 'node';

router.get('/', async function(req, res, next) {
  // Use connect method to connect to the server
  await client.connect();
  console.log('Connected successfully to server');
  const db = client.db(dbName);
  const collection = db.collection('node');
  // Find the first document in the collection
  const first = await collection.findOne();
  // the following code examples can be pasted here...
  res.render('userdata', {data: first});
}); */
// Get all user data
router.get('/', async function(req, res, next) {
  const users = await User.find({});
  res.render('userdata', {data: users});
});
// Get all user data API
router.get('/get-all-user-api', async(req, res) =>{
  try{
    const users = await User.find({});
    res.status(200).json(users);
  }catch(error){
    res.status(500).json(error, error.message);
  }
});
// Add new user form
router.get('/new', function(req, res, next) {
  res.render('adduser');
});
// Add New user to db
router.post('/add', body('name').notEmpty().escape(), async (req, res) => {
  try{
    const result = validationResult(req);
    const users = await User.find({});
    if (result.isEmpty()) {
      const newUser = {
        id: users.length + 1,
        name: req.body.name,
        gender: req.body.gender,
        dob: req.body.dob,
      }
      await User.create(newUser);
      res.redirect('/');    
    }
  }catch(error){
    res.status(500).json(error)
  }
});
// Edit user form
router.get('/edit/:id', async function(req, res, next) {
  const {id} = req.params;
  const user = await User.find({'id':id});
  console.log('user',user);
  res.render('edituser',{ user:user});
});
// Update user data
router.post('/update', body('name').notEmpty().escape(), async (req, res) => {
  try{
    const result = validationResult(req);
    const id = req.body.id;
    const userData = await User.findById(id);
    if(!userData){
        res.status(404).json({message: 'User not found'});
    }
    if (result.isEmpty()) {
      const editUser = {
        name: req.body.name,
        gender: req.body.gender,
        dob: req.body.dob,
      }
      await User.findByIdAndUpdate(id, editUser);
      res.redirect('/');
    }
  }catch(error){
    res.status(500).json(error)
  }
});
// Delete user
router.get('/delete/:id', async function(req, res, next) {
  try{
    const {id} = req.params;
    console.log('id',id);
    const deleteUser  = await User.findByIdAndDelete(id);
    console.log('deleteUser',deleteUser);
    if(deleteUser){
      res.redirect('/');
    }
    res.status(200).json({message :'User not found'});
  }catch(error) { 
      console.log("catch");
      res.status(500).json({message: error.message});
  }
});


module.exports = router;
