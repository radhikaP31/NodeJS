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

router.get('/', async function(req, res, next) {
  const users = await User.find({});
  res.render('userdata', {data: users});
});
router.get('/new', function(req, res, next) {
  res.render('adduser');
});
router.post('/add', body('name').notEmpty().escape(), async (req, res) => {
  const result = validationResult(req);
  const users = await User.find({});
  if (result.isEmpty()) {
    try{
        const newUser = {
          id: users.length + 1,
          name: req.body.name,
          gender: req.body.gender,
          dob: req.body.dob,
        }
        await User.create(newUser);
        res.redirect('/');
      }catch(error){
        res.status(500).json(error)
      }
  }
  res.send({ errors: result.array() });
});

module.exports = router;
