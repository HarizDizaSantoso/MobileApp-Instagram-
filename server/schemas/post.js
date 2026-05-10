const authentication = require("../middlewares/authentication");
const PostModel = require("../models/PostModel");
const redis = require("../config/redis");

const typeDefs = `#graphql
  type Posts {
    _id: ID
    content: String
    tags: [String]
    imgUrl: String
    authorId: ID
    comments: [Comments] 
    likes: [Likes]
    createdAt: String
    updatedAt: String
    author: User
  }

  type Comments {
    content: String
    username: String
    createdAt: String
    updatedAt: String
  }

  type Likes {
    username: String
    createdAt: String
    updatedAt: String
  }

  type Query {
    getAllPosts: [Posts]
    getPostById(_id: ID): Posts
  }

  type Mutation {
    addPost(content: String, tags: [String], imgUrl: String): Posts
    addComment(_id: ID, content: String): Posts
    likes(_id: ID): String
  }
`;

const resolvers = {
  Query: {
    getAllPosts: async (parent, args, { authentication }) => {
      const user = await authentication();

      const postsCache = await redis.get("posts:all");
      if (postsCache) {
        return JSON.parse(postsCache);
      }

      const posts = await PostModel.getAllPosts();
      await redis.set("posts:all", JSON.stringify(posts));
      return posts;
    },

    getPostById: async (parent, args, { authentication }) => {
      const user = await authentication();
      const { _id } = args;

      const getPost = await PostModel.getPostById(_id);
      return getPost;
    },
  },

  Mutation: {
    addPost: async (_, { content, tags, imgUrl }, { authentication }) => {
      const user = await authentication();

      const newPost = {
        content,
        tags,
        imgUrl,
        authorId: user._id,
        comments: [],
        likes: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      await PostModel.addPost(newPost);
      await redis.del("posts:all");
      return newPost;
    },

    addComment: async (_, { _id, content }, { authentication }) => {
      const user = await authentication();

      const newComment = {
        content,
        username: user.username,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const result = await PostModel.addComment(_id, newComment);
      await redis.del("posts:all");
      return result;
    },

    likes: async (_, { _id }, { authentication }) => {
      const user = await authentication();

      const result = await PostModel.likes(_id, user.username);
      await redis.del("posts:all");
      return result;
    },
  },
};

module.exports = {
  postTypeDefs: typeDefs,
  postResolvers: resolvers,
};
