var express = require('express');
var router = express.Router();
var Books = require('../models/book').Books;
var checkAuth = require("../middlewares/checkAuth.js");
/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор, для маршрутов, начинающихся с books');
});
/* Страница футболок*/
router.get("/:nick", checkAuth, async function(req, res, next) {

   var books = await Books.find({nick: req.params.nick});
   console.log(books)
   if(!books.length) return next(new Error("Нет такой футболки в наличии"))
       var book = books[0];
       res.render('book', {
           title: book.title,
           picture: book.avatar,
           desc: book.desc
       })
});
module.exports = router;