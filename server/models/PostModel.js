const { ObjectId } = require("mongodb");
const { database } = require("../config/mongoDB");

class PostModel {
  static collection() {
    return database.collection("posts");
  }

  static async addPost(newPost) {
    const { content, authorId } = newPost;

    if (!content) throw new Error("Content is required");
    if (!authorId) throw new Error("Unauthorized");

    await this.collection().insertOne(newPost);
    return newPost;
  }

  static async getAllPosts() {
    const agg = [
       {
        $lookup: {
          from: "users",
          localField: "authorId",
          foreignField: "_id",
          as: "author",
        },
      },
      {
        $unwind: {
          path: "$author",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $project: {
          "author.password": 0,
        },
      },
      {
        $sort: {
          _id: -1,
        },
      },
    ];
    const posts = await this.collection().aggregate(agg).toArray();
    return posts;
  }

  static async getPostById(_id) {
    const agg = [
      {
        $match: {
          _id: new ObjectId(_id),
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "authorId",
          foreignField: "_id",
          as: "author",
        },
      },
      {
        $unwind: {
          path: "$author",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $project: {
          "author.password": 0,
        },
      },
    ];

    const postById = await this.collection().aggregate(agg).toArray();
    return postById[0];
  }

  static async addComment(postId, newComment) {
    const { content, username } = newComment;

    if (!content) throw new Error("Content is required");
    if (!username) throw new Error("Unauthorized");

    await this.collection().updateOne(
      { _id: new ObjectId(postId) },
      { $push: { comments: newComment } },
    );

    return await this.collection().findOne({ _id: new ObjectId(postId) });
  }

  static async likes(postId, username) {
    const alreadyLikes = await this.collection().findOne({
      _id: new ObjectId(postId),
      "likes.username": username,
    });

    if (alreadyLikes) {
      await this.collection().updateOne(
        { _id: new ObjectId(postId) },
        { $pull: { likes: { username } } },
      );
      return "Unlike Success";
    }

    await this.collection().updateOne(
      { _id: new ObjectId(postId) },
      {
        $push: {
          likes: {
            username,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
        },
      },
    );

    return "Like Success";
  }
}

module.exports = PostModel;
