var express = require('express');
var router = express.Router();

/* GET home page and render the landing page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'HOME' });
});


module.exports = router;