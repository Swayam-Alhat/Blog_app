import mongoose from "mongoose";
import crypto from "crypto";
import { createToken } from "../service/authentication.js";

const userSchema = mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    salt: {
      type: String,
    },
    password: {
      type: String,
      required: true,
    },
    profileImageURL: {
      type: String,
    },
    role: {
      type: String,
      enum: ["USER", "ADMIN"],
      default: "USER",
    },
  },
  { timestamps: true }
);

// Creating a custom mongoose function (static function)

// As hashed passwords in DB cant be decrypt or reconvert into string, so during login, first we find user using email, then we take entered password and his salt to hash user entered / provided password. The resulted hashed password is matched with DB hashed password to check if password is valid.
userSchema.statics.matchPasswordAndGenerateToken = async function (
  email,
  password
) {
  const user = await this.findOne({ email: email });
  if (!user) throw new Error("user not found");
  const salt = user.salt;
  const hashedPassword = user.password;

  // create hash of provided password during login. Then we will match it with already present hash password of that user. If match , password is correct.
  const providedPasswordHash = crypto
    .createHmac("sha256", salt)
    .update(password)
    .digest("hex");

  if (hashedPassword === providedPasswordHash) {
    const token = createToken(user);
    return token;
  } else {
    throw new Error("Invalid password");
  }
};

// like middleware which is used to hash password before saving document in DB.
// schema.pre() is hook which helps to do anything before saving that (refers to "this") document in DB. isModified checks whether provided field is updated or not.

// IMP Note - arrow func ()=>{} DONT Support "This" Keyword. So use normal functions.

userSchema.pre("save", function (next) {
  console.log("middleware before saving document");
  const user = this; // this refers to current document.

  // checks if password is modified
  //On new user creation → isModified("password") is true, so password gets hashed.
  if (user.isModified("password")) {
    // if modified, then rehash the password and update the document.
    const salt = crypto.randomBytes(16).toString(); //built in module.
    const hashedPassword = crypto
      .createHmac("sha256", salt)
      .update(user.password)
      .digest("hex");

    // update document before saving in DB
    this.salt = salt;
    this.password = hashedPassword;
  }

  // call next() to continue saving document.
  next();
});

const User = mongoose.model("user", userSchema);

export default User;
