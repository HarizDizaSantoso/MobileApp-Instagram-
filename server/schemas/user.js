const UserModel = require("../models/UserModel");

const typeDefs = `#graphql
  type User {
    _id: ID
    name: String
    username: String
    email: String
    password: String
  }

  type Query {
    user: [User]
  }

  type Mutation {
    register(name: String, username:String, email: String, password: String): User
    login(email: String, password: String): String
  }
`

const resolvers = {
  Mutation: {
    register: async (_, args) => {
      const {name, username, email, password} = args

      const newUser = {name, username, email, password}
      const result = await UserModel.register(newUser)
      return result
    },

    login: async (_, {email, password}) => {
      const token = await UserModel.login(email, password)
      return token
    }
  }
}

module.exports = {
  userTypeDefs: typeDefs,
  userResolvers: resolvers
}

