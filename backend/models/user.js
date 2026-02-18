const mongoose = require("mongoose");

const SkinResult = require("./skin-result");

const userSchema = new mongoose.Schema({
  username: String,
  passwordHash: String,
  skinResults: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SkinResult",
    },
  ],
});

// Adjusted .toJSON method for Mongoose 8
userSchema.set("toJSON", {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;
    // Ensure sensitive data is not exposed
    delete returnedObject.passwordHash;
  },
  minimize: false, // Optional: Retain empty objects if needed
});

// Updated pre("remove") hook
userSchema.pre("remove", async function (next) {
  try {
    // 'this' refers to the user being removed
    await SkinResult.deleteMany({ user: this._id });
    next();
  } catch (error) {
    next(error); // Pass error to next middleware
  }
});

const User = mongoose.model("User", userSchema);

module.exports = User;