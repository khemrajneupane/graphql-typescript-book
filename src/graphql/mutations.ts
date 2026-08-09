import { graphql } from "../gql";

export const ADD_BOOK = graphql(`
  mutation AddBook($title: String!, $author: String!, $year: Int!) {
    addBook(title: $title, author: $author, year: $year) {
      id
      title
      author
      year
      is_read
    }
  }
`);

export const UPDATE_BOOK = graphql(`
  mutation UpdateBook(
    $id: ID!
    $title: String
    $author: String
    $year: Int
    $is_read: Boolean
  ) {
    updateBook(
      id: $id
      title: $title
      author: $author
      year: $year
      is_read: $is_read
    ) {
      id
      title
      author
      year
      is_read
    }
  }
`);

export const DELETE_BOOK = graphql(`
  mutation DeleteBook($id: ID!) {
    deleteBook(id: $id)
  }
`);
