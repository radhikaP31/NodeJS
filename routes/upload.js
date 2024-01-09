const express = require('express');
const router = express.Router();
const { query, validationResult, body } = require('express-validator');
const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })
const app = express();

router.get('/',(req, res, next) => {
    res.render('upload');
});

router.post('/file', upload.single('upload_file'), (req, res,next) => {
    const result = validationResult(req);
    if (result.isEmpty()) {
        let responseText = `Hello, ${req.body.team_name}`;
        responseText += '<br> Uploading is in progress... <br>File Name: '+ req.file.originalname;
        return res.send(responseText);
    }
    res.send({ errors: result.array() });
});

module.exports = router;