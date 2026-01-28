const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

/*
  SCHEMA (from article)
*/
const schema = buildSchema(`
  type User {
    id: ID!
    name: String!
    email: String!
    age: Int
  }

  type Query {
    users: [User!]!
    user(id: ID!): User!
  }

  type Mutation {
    createUser(id: ID!, name: String!, email: String!, age: Int): User!
    updateUser(id: ID!, name: String, email: String, age: Int): User!
    deleteUser(id: ID!): User!
  }
`);

/*
  FAKE DATABASE (db.js concept)
*/
let users = [
  { id: 1, name: "Ragul", email: "Ragul@gmail.com", age: 22 },
  { id: 2, name: "Aakashana", email: "aaks0405@gmail.com", age: 23 }
];

/*
  RESOLVERS (resolvers.js concept)
*/
const root = {
  // Queries
  users: () => users,

  user: ({ id }) => {
    return users.find(u => u.id == id);
  },

  // Mutations
  createUser: ({ id, name, email, age }) => {
    const newUser = { id, name, email, age };
    users.push(newUser);
    return newUser;
  },

  updateUser: ({ id, name, email, age }) => {
    const user = users.find(u => u.id == id);
    if (!user) throw new Error("User not found");

    if (name !== undefined) user.name = name;
    if (email !== undefined) user.email = email;
    if (age !== undefined) user.age = age;

    return user;
  },

  deleteUser: ({ id }) => {
    const index = users.findIndex(u => u.id == id);
    if (index === -1) throw new Error("User not found");

    return users.splice(index, 1)[0];
  }
};

/*
  EXPRESS SERVER
*/
const app = express();

app.use(
  "/graphql",
  graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
  })
);

app.listen(4000, () => {
  console.log("GraphQL Server running at http://localhost:4000/graphql");
});
