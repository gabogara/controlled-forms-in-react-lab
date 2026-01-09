import React from "react";
import { useState } from "react";

const Bookshelf = () => {
  const [books, setBooks] = useState([
    { title: "Fourth Wing", author: "Rebecca Yarros" },
    { title: "The Lion, the Witch and the Wardrobe", author: "C.S. Lewis" },
  ]);
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
  });
  const handleInputChange = (event) => {
    setNewBook({ ...newBook, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!newBook.title.trim() || !newBook.author.trim()) return;

    setBooks((prevBooks) => [...prevBooks, newBook]);

    // Reset
    setNewBook({ title: "", author: "" });
  };
  return (
    <div className="bookshelfDiv">
      <div className="formDiv">
        <h3>Add a Book</h3>
        <form onSubmit={handleSubmit}>
          <label htmlFor="title">
            Title:
            <input
              id="title"
              type="text"
              name="title"
              value={newBook.title}
              required
              onChange={handleInputChange}
            />
          </label>
          <label htmlFor="author">
            Author:
            <input
              id="author"
              type="text"
              name="author"
              value={newBook.author}
              required
              onChange={handleInputChange}
            />
          </label>
          <button type="submit">Add Book</button>
        </form>
      </div>
      <div className="bookCardsDiv">
        {books.map((book, idx) => (
          <div key={`${book.title}-${book.author}-${idx}`} className="bookCard">
            <p>
              <strong>{book.title}</strong>
            </p>
            <p>{book.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Bookshelf;
