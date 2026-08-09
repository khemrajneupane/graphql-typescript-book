export const typeDefs = `#graphql
  type Book {
    id: ID!
    title: String!
    author: String!
    year: Int!
    is_read: Boolean!
  }

  type Query {
    books: [Book!]!
  }
`;
