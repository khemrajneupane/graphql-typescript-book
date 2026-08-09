import { graphql } from "../gql";

export const GET_BOOKS = graphql(`
  query GetBooks {
    books {
      id
      title
      author
      year
      is_read
    }
  }
`);
