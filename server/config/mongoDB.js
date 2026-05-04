const { MongoClient } = require("mongodb");
const uri = process.env.MONGODB_URI;

// Replace the uri string with your connection string
const client = new MongoClient(uri);
const database = client.db("gc-01");


module.exports = {
  database
}