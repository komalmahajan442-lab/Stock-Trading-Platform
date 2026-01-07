const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose");

const { UserSchema } = require("../schema/UserSchema");


const UserModel = mongoose.model("user", UserSchema);

module.exports = { UserModel };
