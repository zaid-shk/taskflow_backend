const mongoose = require("mongoose");
const { Schema } = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

const projectSchema = new Schema(
  {
    projectName: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 100,
      trim: true,
    },

    description: {
      type: String,
      maxlength: 500,
      trim: true,
    },

    owner: {
      type: ObjectId,
      ref: "Users",
      required: true,
    },

    status: {
      type: String,
      enum: ["active", "completed", "archived"],
      default: "active",
    },
    
    is_color: {
      type: String,
      default: "black",
    },
    is_favorite: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

const projectModel = mongoose.model("Projects", projectSchema);
module.exports = {
  projectModel,
};
