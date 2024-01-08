var express = require('express');
var router = express.Router();
const { query, validationResult, body } = require('express-validator');
const app = express();

router.get('/', (req, res, next) => {
  res.render('form');
})
// For Get Request
/* router.get('/validate_name', query('team_name').notEmpty().escape(), (req, res) => {
    const result = validationResult(req);
    console.log(result);
    if (result.isEmpty()) {
        return res.send(`Hello, ${req.query.team_name}!`);
    }
    res.send({ errors: result.array() });
}); */
// For post request
router.post('/validate_name', body('team_name').notEmpty().escape(), (req, res) => {
    const result = validationResult(req);
    console.log(result);
    if (result.isEmpty()) {
        return res.send(`Hello, ${req.body.team_name}!`);
    }
    res.send({ errors: result.array() });
});
// Custom Message
// router.post('/validate_name',
//     body('team_name').custom(async value => {
//         const name = await value;
//       if (!name.isEmpty()) {
//         throw new Error('Name is Required.');
//       }
//     }),
//     (req, res) => {
//         return res.send(`Hello, ${req.body.team_name}!`);
//     },
//   );
// module.exports = router;
