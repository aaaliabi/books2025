var mongoose = require('mongoose')
var Schema = mongoose.Schema

var booksSchema = new Schema({
  title: String,
  nick: {
    type: String,
    unique: true,
    required: true
  },
  avatar: String,
  desc: String,
  created: {
    type: Date,
    default: Date.now
  }
})

module.exports.Books = mongoose.model("Books", booksSchema);