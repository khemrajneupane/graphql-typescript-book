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

    type Mutation {
        addBook(
            title: String!
            author: String!
            year: Int!
        ): Book!

        updateBook(
            id: ID!
            title: String
            author: String
            year: Int
            is_read: Boolean
        ): Book!

        deleteBook(
            id: ID!
        ): Boolean!
    }
`;
