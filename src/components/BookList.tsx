import { useQuery } from "@apollo/client/react";
import { GET_BOOKS } from "../graphql/queries";

export default function BookList() {
  const { loading, error, data } = useQuery(GET_BOOKS);

  if (loading) {
    return <p>Loading books...</p>;
  }

  if (error) {
    return <p>Error: {error.message}</p>;
  }

  return (
    <div>
      <h2>Books</h2>

      {data?.books.map((book) => (
        <div key={book.id}>
          <h3>{book.title}</h3>

          <p>
            {book.author} ({book.year})
          </p>

          <p>Read: {book.is_read ? "Yes" : "No"}</p>
        </div>
      ))}
    </div>
  );
}
