const { ObjectId } = require("mongodb");
const { database } = require("../config/mongoDB");

class FollowModel {
  static collection() {
    return database.collection("follows");
  }

  static async addFollow(followerId, followingId) {
    const alreadyFollow = await this.collection().findOne({
      followerId: new ObjectId(followerId),
      followingId: new ObjectId(followingId),
    });

    if (alreadyFollow) {
      await this.collection().deleteOne({ _id: alreadyFollow._id });
      return "Unfollow Success";
    }

    await this.collection().insertOne({
      followerId: new ObjectId(followerId),
      followingId: new ObjectId(followingId),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    return "Follow Success"
  }
}

module.exports = FollowModel;
