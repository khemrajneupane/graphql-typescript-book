export const typeDefs = `#graphql
  type Book {
    id: ID!
    title: String!
    author: String!
    year: Int!
    isRead: Boolean!
  }

  type Query {
    books: [Book!]!
  }
`;
