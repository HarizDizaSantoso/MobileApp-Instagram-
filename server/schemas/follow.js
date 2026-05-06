const authentication = require("../middlewares/authentication");
const FollowModel = require("../models/FollowModel");

const typeDefs = `#graphql
  type Follows {
    _id: ID
    followerId: ID
    followingId: ID
    createdAt: String
    updatedAt: String
  }

  type Mutation { 
    follow(followingId: ID): String
  }
`;

const resolvers = {
  Mutation: {
    follow: async (parent, {followingId}, { authentication }) => {
      const user = await authentication();

      return await FollowModel.addFollow(user._id, followingId);
    },
  },
};


module.exports = {
  followTypeDefs: typeDefs,
  followResolvers: resolvers,
}