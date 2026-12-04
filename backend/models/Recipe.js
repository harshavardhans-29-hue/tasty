
const mongoose = require("mongoose");

const ingredientSchema = new mongoose.Schema({
  n: { type: String, required: true },
  a: { type: Number, default: 0 },
  u: { type: String, default: "" }
}, { _id: false });

const recipeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  emoji: String,
  color: String,
  photo: { type: String, default: "" },
  time: Number,
  difficulty: String,
  tags: [String],
  servings: Number,
  desc: String,
  ingredients: [ingredientSchema],
  steps: [String],
  custom: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model("Recipe", recipeSchema);
