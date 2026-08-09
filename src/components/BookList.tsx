import { useState } from "react";
import { useMutation, useQuery } from "@apollo/client/react";

import { DELETE_BOOK, UPDATE_BOOK } from "../graphql/mutations";
import { GET_BOOKS } from "../graphql/queries";

export default function BookList() {
  const { loading, error, data } = useQuery(GET_BOOKS);

  const [editingId, setEditingId] = useState<string | null>(null);

  const [deleteBook, { loading: deleteLoading }] = useMutation(DELETE_BOOK, {
    refetchQueries: [GET_BOOKS],
  });

  const [updateBook, { loading: updateLoading }] = useMutation(UPDATE_BOOK, {
    refetchQueries: [GET_BOOKS],
  });

  const handleDelete = async (id: string) => {
    try {
      await deleteBook({
        variables: {
          id,
        },
      });
    } catch (error) {
      console.error("Failed to delete book:", error);
    }
  };

  const handleUpdate = async (
    id: string,
    title: string,
    author: string,
    year: number,
    is_read: boolean,
  ) => {
    try {
      await updateBook({
        variables: {
          id,
          title,
          author,
          year,
          is_read,
        },
      });

      setEditingId(null);
    } catch (error) {
      console.error("Failed to update book:", error);
    }
  };

  if (loading) {
    return (
      <section className="books-section">
        <div className="loading-state">Loading your books...</div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="books-section">
        <h2>Unable to load books</h2>
        <p>{error.message}</p>
      </section>
    );
  }

  const books = data?.books ?? [];

  return (
    <section className="books-section">
      <div className="section-header">
        <div>
          <span className="section-label">COLLECTION</span>
          <h2>Your books</h2>
        </div>

        <span className="book-count">
          {books.length} {books.length === 1 ? "book" : "books"}
        </span>
      </div>

      {books.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📚</div>
          <h3>Your library is empty</h3>
          <p>Add your first book using the form above.</p>
        </div>
      ) : (
        <div className="book-grid">
          {books.map((book) => (
            <article className="book-card" key={book.id}>
              <div className="book-cover">
                <span>BOOK</span>
              </div>

              <div className="book-content">
                {editingId === book.id ? (
                  <EditBookForm
                    book={book}
                    onSave={handleUpdate}
                    onCancel={() => setEditingId(null)}
                    loading={updateLoading}
                  />
                ) : (
                  <>
                    <div className="book-top">
                      <span
                        className={
                          book.is_read
                            ? "status-badge read"
                            : "status-badge unread"
                        }
                      >
                        {book.is_read ? "✓ Read" : "○ Unread"}
                      </span>

                      <span className="book-year">{book.year}</span>
                    </div>

                    <h3>{book.title}</h3>

                    <p className="book-author">{book.author}</p>

                    <div className="book-actions">
                      <button
                        className="edit-button"
                        onClick={() => setEditingId(book.id)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-button"
                        onClick={() => handleDelete(book.id)}
                        disabled={deleteLoading}
                      >
                        {deleteLoading ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function EditBookForm({
  book,
  onSave,
  onCancel,
  loading,
}: {
  book: {
    id: string;
    title: string;
    author: string;
    year: number;
    is_read: boolean;
  };
  onSave: (
    id: string,
    title: string,
    author: string,
    year: number,
    is_read: boolean,
  ) => void;
  onCancel: () => void;
  loading: boolean;
}) {
  const [title, setTitle] = useState(book.title);
  const [author, setAuthor] = useState(book.author);
  const [year, setYear] = useState(book.year);
  const [isRead, setIsRead] = useState(book.is_read);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onSave(book.id, title, author, year, isRead);
  };

  return (
    <form onSubmit={handleSubmit} className="edit-form">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Book title"
      />

      <input
        type="text"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        placeholder="Author"
      />

      <input
        type="number"
        value={year}
        onChange={(e) => setYear(Number(e.target.value))}
        placeholder="Year"
      />

      <label>
        <input
          type="checkbox"
          checked={isRead}
          onChange={(e) => setIsRead(e.target.checked)}
        />
        Read
      </label>

      <div className="book-actions">
        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save"}
        </button>

        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
