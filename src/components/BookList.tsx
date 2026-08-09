import { useMutation, useQuery } from "@apollo/client/react";

import { DELETE_BOOK } from "../graphql/mutations";
import { GET_BOOKS } from "../graphql/queries";

export default function BookList() {
  const { loading, error, data } = useQuery(GET_BOOKS);

  const [deleteBook, { loading: deleteLoading }] = useMutation(DELETE_BOOK, {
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

  if (loading) {
    return (
      <section className="books-section">
        <div className="section-heading">
          <h2>Your books</h2>
        </div>

        <div className="loading-state">Loading your books...</div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="books-section">
        <div className="error-card">
          <h2>Unable to load books</h2>
          <p>{error.message}</p>
        </div>
      </section>
    );
  }

  const books = data?.books ?? [];

  return (
    <section className="books-section">
      <div className="section-heading books-heading">
        <div>
          <p className="eyebrow">COLLECTION</p>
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
                <div className="book-top">
                  <span
                    className={
                      book.is_read ? "status-badge read" : "status-badge unread"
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
                    className="delete-button"
                    onClick={() => handleDelete(book.id)}
                    disabled={deleteLoading}
                  >
                    {deleteLoading ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
