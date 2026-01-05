

const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');

const workSchema = new mongoose.Schema({ 
  name: String 
});

workSchema.methods.show = function () {
  console.log(`${this.name} — в магазине прямо сейчас!`);
};

const Work = mongoose.model('Books', workSchema);

const dune = new Work({ name: 'Book Dune' });
dune.save().then(() => {
  console.log('Книга сохранена!');
  dune.show(); 
});