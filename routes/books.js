var express = require('express');
var router = express.Router();
var Books = require('../models/book').Books;
/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор, для маршрутов, начинающихся с books');
});
/* Страница книг */
router.get("/:nick", async function(req, res, next) {
   var books = await Books.find({nick: req.params.nick});
   console.log(books)
   if(!books.length) return next(new Error("У нас нет такой книги("))
       var book = books[0];
       res.render('cat', {
           title: book.title,
           picture: book.avatar,
           desc: book.desc
       })
});

module.exports = router;