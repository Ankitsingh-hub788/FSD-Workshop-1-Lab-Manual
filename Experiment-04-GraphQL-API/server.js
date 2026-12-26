
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

// Define GraphQL schema
const schema = buildSchema(`
    type Query {
        hello: String
        student: Student
    }

    type Student {
        id: Int
        name: String
        course: String
    }
`);

// Define resolver functions
const root = {
    hello: () => {
        return "Welcome to GraphQL API!";
    },

    student: () => {
        return {
            id: 1,
            name: "Student",
            course: "B.Tech"
        };
    }
};

// Configure GraphQL endpoint
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start server
app.listen(4000, () => {
    console.log('GraphQL server running at http://localhost:4000/graphql');
});
