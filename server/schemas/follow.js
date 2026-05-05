const FollowModel = require("../models/FollowModel")

const typeDefs = `#graphql
  type Follows {
    _id: ID
    followerId: ID
    followingId: ID
    createdAt: Date
    updatedAt: Date
  }

  type mutation {
    
  }
`