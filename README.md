# 🍽️ Tasty – Recipe App

Tasty is a simple and interactive recipe application designed to help users explore, discover, and manage recipes in one place. The application provides a clean user interface and stores recipe data using the Claude Artifact Runtime.

## 🚀 Features

- **Recipe Collection:** Explore six starter recipes stored in JSON format.
- **Recipe Management:** Store and manage recipe information in a database.
- **Interactive Interface:** User-friendly design with a single-page application structure.
- **JSON Seed Data:** Starter recipes are provided as individual JSON documents.
- **Database Integration:** Uses Claude Artifact Runtime for database operations.
- **Asset Management:** Uses the Claude Assets API for managing application assets.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- JSON
- Claude Artifact Runtime (`claude.use("db")` and `claude.use("assets")`)

## 📁 Project Structure

```text
Tasty-Recipe-App/
│
├── index.html
│
├── seed/
│   ├── recipe1.json
│   ├── recipe2.json
│   ├── recipe3.json
│   ├── recipe4.json
│   ├── recipe5.json
│   └── recipe6.json
│
└── README.md
```

## ⚙️ Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
```

### 2. Navigate to the Project Folder

```bash
cd Tasty-Recipe-App
```

### 3. Run the Application

Open `index.html` in the Claude Artifact Runtime environment to use the application with its integrated database and asset functionality.

## 🗄️ Database Configuration

Tasty uses the Claude Artifact Runtime for storing and accessing recipe data.

- `claude.use("db")` – Handles database operations.
- `claude.use("assets")` – Handles asset management.

The six JSON files inside the `seed/` directory contain the initial recipe documents for the `recipes` collection.

**Running Outside Claude Artifacts:**

To run the application on another platform, replace the Claude-specific database and asset integrations with a backend service such as Firebase or Supabase. Load the JSON seed files into a `recipes` table or collection.

## 📌 Future Improvements

- Recipe search and filtering
- User authentication
- Save favorite recipes
- Add and edit personal recipes
- Shopping list generation
- Recipe categories and dietary filters

## 👨‍💻 Project Information

**Project Name:** Tasty – Recipe App  
**Project Type:** Web Application  
**Architecture:** Single-page application  
**Data Format:** JSON  
**Database:** Claude Artifact Runtime

---

**Tasty – Discover recipes, explore flavors, and make cooking easier!** 🍳
