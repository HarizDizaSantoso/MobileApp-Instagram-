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
    const posts = await this.collection().find().toArray();
    return posts;
  }
}

module.exports = PostModel;
