const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');


var Books = require('./models/book.js').Books



var books = new Books({
   title: "Book Dune",
   nick: "dune",

})




books.save();