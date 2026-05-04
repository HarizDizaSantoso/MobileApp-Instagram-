const {database} = require("../config/mongoDB"); 

const UserModel = {
  static collection() {
    return database.collection("users");
  }

}