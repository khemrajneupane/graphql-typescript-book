import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

import { typeDefs } from "./schema";
import { resolvers } from "./resolvers";

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const port = process.env.PORT ? parseInt(process.env.PORT) : 4000;

const { url } = await startStandaloneServer(server, {
  listen: { port },
});

console.log(`GraphQL server running at ${url}`);
