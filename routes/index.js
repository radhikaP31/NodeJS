var express = require('express');
var router = express.Router();
/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.get('/test-get', function(req, res, next) {
  res.render('index', { title: 'Expressing' });
});

router.post('/test-post', function(req, res, next) {
  res.send('This is post route');
});

router.get('/check-time', (req, res) => {
  let responseText = 'Hello World!<br>'
  responseText += `<small>Requested at: ${new Date(Date.now())}</small>`
  res.send(responseText)
})

router.get('/user/:id', (req, res, next) => {
  res.render('requesttype', { method: req.method});
  // res.send('Request Type:' + req.method)
})
router.get('/error', (req, res, next) => {
  throw new Error('BROKEN')
})


module.exports = router;
