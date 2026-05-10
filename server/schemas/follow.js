const FollowModel = require("../models/FollowModel");

const typeDefs = `#graphql
  type Follows {
    _id: ID
    followerId: ID
    followingId: ID
    createdAt: String
    updatedAt: String
  }

  type Query {
    getFollowing: [User]
  }

  type Mutation {
    follow(followingId: ID): String
  }
`;

const resolvers = {
  Query: {
    getFollowing: async (parent, args, { authentication }) => {
      const user = await authentication();
      return await FollowModel.getFollowing(user._id);
    },
  },
  Mutation: {
    follow: async (parent, { followingId }, { authentication }) => {
      const user = await authentication();
      return await FollowModel.addFollow(user._id, followingId);
    },
  },
};

module.exports = {
  followTypeDefs: typeDefs,
  followResolvers: resolvers,
};
