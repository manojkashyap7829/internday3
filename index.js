const express = require("express");
const app = express();
app.use(express.json()); // ✅ Allow JSON body parsing

// 📚 Sample data (in-memory)
let books = [
  { id: 1, title: "Book One", author: "Author A" },
  { id: 2, title: "Book Two", author: "Author B" },
  { id: 3, title: "Book Three", author: "Author C" }
];

// 📖 GET all books
app.get("/books", (req, res) => {
  res.json(books);
});

// ➕ POST - Add a new book
app.post("/books", (req, res) => {
  const newBook = {
    id: Date.now(), // ✅ unique ID that never repeats
    title: req.body.title,
    author: req.body.author
  };

  books.push(newBook);
  res.status(201).json({
    message: "Book added successfully",
    book: newBook
  });
});

// ✏ PUT - Update a book
app.put("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = books.findIndex(book => book.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Book not found" });
  }

  books[index] = {
    ...books[index],
    title: req.body.title || books[index].title,
    author: req.body.author || books[index].author
  };

  res.json({
    message: "Book updated successfully",
    updatedBook: books[index]
  });
});

// ❌ DELETE - Delete a book
app.delete("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  console.log("Requested delete ID:", id); // 🪵 Debug log

  const index = books.findIndex(book => book.id === id);
  console.log("Found index:", index);

  if (index === -1) {
    return res.status(404).json({ message: "Book not found" });
  }

  const deletedBook = books[index]; // ✅ Save the book before deletion
  books.splice(index, 1); // ✅ Delete only that one

  res.json({
    message: "Book deleted successfully",
    deletedBook: deletedBook,
    remainingBooks: books
  });
});

// 🚀 Start the server
const PORT = 3000;
app.listen(PORT, () => console.log(✅ Server running on http://localhost:${PORT}))