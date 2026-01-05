var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница Cinderella */
router.get('/cinderella', function(req, res, next) {
    res.render('books', {
        title: "Book Cinderella",
        picture: "images/cinderella.jpg",
        desc: "Сказка о доброте и надежде, где трудолюбие вознаграждается, мечты сбываются, а волшебство помогает преодолеть несправедливость судьбой, временем, испытаниями, верой, любовью."
    });
});
/* Страница Dune */
router.get('/dune', function(req, res, next) {
    res.render('books', {
        title: "Book Dune",
        picture: "images/dune.jpg",
        desc: "Эпическая научная фантастика о власти, экологии и судьбе, где пустынная планета Арракис формирует героев, религию и будущее человечества через конфликты."
    });
});
/* Страница Anna Karenina */
router.get('/karenina', function(req, res, next) {
    res.render('books', {
        title: "Book Anna Karenina",
        picture: "images/karenina.jpg",
        desc: "Классический роман Толстого о любви, долге и трагическом выборе, раскрывающий психологию общества, семьи, страстей и моральных противоречий эпохи России девятнадцатого."
    });
});

module.exports = router;
