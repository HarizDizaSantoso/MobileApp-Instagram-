//User pada line 19 itu adalah output / response untuk user

const UserModel = require("../models/UserModel");

const typeDefs = `#graphql
  type User {
    _id: ID
    name: String
    username: String
    email: String
    following: [followUser]
    followers: [followUser]
  },

type followUser {
  _id: ID
  name: String
  username: String
  email: String
}

  type Query {
    user: [User]
    searchUser(name: String, username: String): [User]
    getUserById(_id: ID) : User
  }

  type Mutation {
    register(name: String, username:String, email: String, password: String): User 
    login(username: String, password: String): String
  }
`

const resolvers = {
  Query: {
    searchUser: async (_, args, contextValue) => {
      await contextValue.authentication()
      const {name, username} = args

      const searchResult = await UserModel.getAllUsers(name, username)
      return searchResult
    },

    getUserById: async (_, args, contextValue) => {
      await contextValue.authentication()
      const {_id} = args

      const getUser = await UserModel.getUserById(_id)
      return getUser
    }
  },

  Mutation: {
    register: async (_, args) => {
      const {name, username, email, password} = args

      const newUser = {name, username, email, password}
      const result = await UserModel.register(newUser)
      return result
    },

    login: async (_, {username, password}) => {
      const token = await UserModel.login(username, password)
      return token
    }
  }
}

module.exports = {
  userTypeDefs: typeDefs,
  userResolvers: resolvers
}

