const {database} = require("../config/mongoDB"); 
const bcrypt = require("bcryptjs")

class UserModel {
  static collection() {
    return database.collection("users");
  }

  static async create(newUser) {
    const {nama, username, email, password} = newUser

    if(!username) throw new Error("Username is required")
    if(!email) throw new Error("Email is required")
    if(!password) throw new Error("Password is required")

    if(password < 6) {
      throw new Error("Password must be at least 5 characters")
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if(!emailRegex.test(email)) {
      throw new Error("Invalid email format")
    }

    const existingUsername = await this.collection().findOne({username})
    if(existingUsername) {
      throw new Error("Username already taken")
    }

    const existingEmail = await this.collection().findOne({email})
    if(existingEmail) {
      throw new Error("Email already registered")
    }

    const hashPassword = await bcrypt.hash(password, 10)

    const result = await this.collection().insertOne({
      ...newUser,
      password: hashPassword
    })
    return {...newUser, _id: result.insertedId}
  }
}

module.exports = UserModel;