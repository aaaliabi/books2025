var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница cinderella*/
router.get('/cinderella', function(req, res, next) {
    res.send("<h1>Страница Книги Cinderella</h1>")
});
/* Страница anna karenina */
router.get('/karenina', function(req, res, next) {
    res.send("<h1>Страница Книги Anna Karenina</h1>")
});

/* Страница dune */
router.get('/dune', function(req, res, next) {
    res.send("<h1>Страница Книги dune</h1>")
});
module.exports = router;
