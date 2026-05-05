const {verifyToken} = require("../helpers/jwt")
const {database} = require("../config/mongoDB")

const authentication = async (req) => {
  const authorization = req.headers.authorization
  if (!authorization) throw new Error("Unauthorized")

  const [tokenType, tokenValue] = authorization.split(" ")
  if (tokenType !== "Bearer" || !tokenValue) {
    throw new Error("Unauthorized")
  }

  const payload = verifyToken(tokenValue)

  const user = await database.collection("users").findOne({
    username: payload.username
  })

  if (!user) {
    throw new Error("Unauthorized")
  }

  return {_id: user._id, username: user.username}
}

module.exports = authentication