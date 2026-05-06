require("dotenv").config()
const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");
const { userTypeDefs, userResolvers } = require("./schemas/user");
const authentication = require("./middlewares/authentication");
const { postTypeDefs, postResolvers } = require("./schemas/post");
const { followTypeDefs, followResolvers } = require("./schemas/follow");

const server = new ApolloServer({
  typeDefs: [userTypeDefs, postTypeDefs, followTypeDefs],
  resolvers:[userResolvers, postResolvers, followResolvers]
});

async function startServer() {
  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
    context: async ({req}) => {
      return {
        authentication: () => authentication(req)
      }
    }
  });

  console.log(`🚀  Server ready at: ${url}`);
}

startServer();


// Context adalah function yang berjalan setiap ada request ke server
