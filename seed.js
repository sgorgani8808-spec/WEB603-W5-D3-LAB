const mongoose = require("mongoose");

// ✅ CONNECT TO MONGODB (THIS IS WHAT YOU’RE MISSING)
mongoose
  .connect("mongodb://127.0.0.1:27017/booklist")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("Connection error:", err));

// ✅ DEFINE SCHEMA PROPERLY
const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  author: {
    type: String,
    required: true
  }
});

const Book = mongoose.model("Book", bookSchema);

// ✅ YOUR DATA
const books = [
  { title: "Da Vinci Code", author: "Dan Brown" },
  { title: "Lord of The Rings", author: "J.R.R. Tolkien" },
  { title: "The Alchemist", author: "Paul Coelho" },
  { title: "A Tale of Two Cities", author: "Charles Dickens" }
];

// ✅ SEED FUNCTION
async function seedData() {
  try {
    await Book.deleteMany({});
    await Book.insertMany(books);
    console.log("✅ Books inserted");
  } catch (error) {
    console.log("❌ Error:", error);
  } finally {
    mongoose.connection.close();
  }
}

seedData();