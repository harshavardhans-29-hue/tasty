# Tasty – recipe app

- index.html : the whole app (single file, UI + logic)
- seed/*.json : the 6 starter recipes (one document each for the `recipes` collection)

Note: the app stores data through the Claude artifact runtime (`claude.use("db")`, `claude.use("assets")`),
so it works when published as a Claude artifact. To run it elsewhere, replace those calls
with your own backend (e.g. Firebase/Supabase) and load seed/*.json into a `recipes` table.
