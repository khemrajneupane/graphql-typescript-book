import { useState } from "react";
import { useMutation } from "@apollo/client/react";

import { ADD_BOOK } from "../graphql/mutations";
import { GET_BOOKS } from "../graphql/queries";

export default function AddBook() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("");

  const [addBook, { loading, error }] = useMutation(ADD_BOOK, {
    refetchQueries: [GET_BOOKS],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !author.trim() || !year) {
      return;
    }

    try {
      await addBook({
        variables: {
          title: title.trim(),
          author: author.trim(),
          year: Number(year),
        },
      });

      setTitle("");
      setAuthor("");
      setYear("");
    } catch {
      // Apollo exposes the error through the error state
    }
  };

  return (
    <section className="add-book-card">
      <div className="section-heading">
        <div>
          <h2>Add a new book</h2>
          <p>Add a book to the collection.</p>
        </div>
      </div>

      <form className="book-form" onSubmit={handleSubmit}>
        <div className="form-field form-field-title">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            placeholder="e.g. The Old Man and the Sea"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="author">Author</label>
          <input
            id="author"
            type="text"
            placeholder="e.g. Earnest Hemingway"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </div>

        <div className="form-field year-field">
          <label htmlFor="year">Year</label>
          <input
            id="year"
            type="number"
            placeholder="1979"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          />
        </div>

        <button className="primary-button" type="submit" disabled={loading}>
          {loading ? "Adding..." : "+ Add Book"}
        </button>
      </form>

      {error && (
        <p className="error-message">Something went wrong: {error.message}</p>
      )}
    </section>
  );
}
