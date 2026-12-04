
require("dotenv").config();

const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
const Recipe = require("./models/Recipe");

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    const seedFolder = path.join(__dirname, "../seed");

    const files = fs.readdirSync(seedFolder)
      .filter(file => file.endsWith(".json"));

    let count = 0;

    for (const file of files) {
      const filePath = path.join(seedFolder, file);
      const content = JSON.parse(
        fs.readFileSync(filePath, "utf8")
      );

      const documents = Array.isArray(content)
        ? content
        : [content];

      for (const recipe of documents) {
        await Recipe.findOneAndUpdate(
          { title: recipe.title },
          { $set: { ...recipe, custom: false } },
          { upsert: true, new: true, runValidators: true }
        );

        count++;
        console.log("Imported:", recipe.title);
      }
    }

    console.log(`Successfully processed ${count} recipes`);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
