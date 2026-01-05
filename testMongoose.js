const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');


const work = mongoose.model('Books', { name: String });


const dune = new work({ name: 'dune' });
dune.save().then(() => console.log('Книга сохранена!)'));