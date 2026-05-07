const { hashPassword, comparePassword } = require("../helpers/bcrypt");
const { signToken } = require("../helpers/jwt");
const { database } = require("../config/mongoDB");
const {ObjectId} = require("mongodb")

class UserModel {
  static collection() {
    return database.collection("users");
  }

  static async register(newUser) {
    const { nama, username, email, password } = newUser;

    if (!username) throw new Error("Username is required");
    if (!email) throw new Error("Email is required");
    if (!password) throw new Error("Password is required");

    if (password.length < 6) {
      throw new Error("Password must be at least 5 characters");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error("Invalid email format");
    }

    const existingUsername = await this.collection().findOne({ username });
    if (existingUsername) {
      throw new Error("Username already taken");
    }

    const existingEmail = await this.collection().findOne({ email });
    if (existingEmail) {
      throw new Error("Email already registered");
    }

    const hash = hashPassword(password)

    const result = await this.collection().insertOne({
      ...newUser,
      password: hash,
    });
    return { ...newUser, _id: result.insertedId };
  }

  static async login(username, password) {
    if (!username) throw new Error("Username is required");
    if (!password) throw new Error("Password is required");

    const user = await this.collection().findOne({ username });
    if (!user) throw new Error("Invalid username or password");

    const validPass = comparePassword(password, user.password);
    if (!validPass) throw new Error("Invalid username or password");

    const token = signToken(
      { _id: user._id, username: user.username }
    );

    return token;
  }

  static async getAllUsers(name = "", username = "" ) {
    const users = await this.collection().find({
      name: {
        $regex: name,
        $options: "i"
      },
      username: {
        $regex: username,
        $options: "i"
      }
    }).toArray()
    return users;
  }

  static async getUserById(_id) {
    const agg = [
  {
    '$match': {
      '_id': new ObjectId(_id)
    }
  }, {
    '$lookup': {
      'from': 'follows', 
      'localField': '_id', 
      'foreignField': 'followerId', 
      'as': 'following'
    }
  }, {
    '$lookup': {
      'from': 'users', 
      'localField': 'following.followingId', 
      'foreignField': '_id', 
      'as': 'following'
    }
  }, {
    '$lookup': {
      'from': 'follows', 
      'localField': '_id', 
      'foreignField': 'followingId', 
      'as': 'followers'
    }
  }, {
    '$lookup': {
      'from': 'users', 
      'localField': 'followers.followerId', 
      'foreignField': '_id', 
      'as': 'followers'
    }
  }, {
    '$project': {
      'following.password': 0, 
      'followers.password': 0
    }
  }
];
  const user = await this.collection().aggregate(agg).toArray()
  return user[0]
  }
}

module.exports = UserModel;


// "i" pada option artinya inCaseSensitive