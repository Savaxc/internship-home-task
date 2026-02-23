# GraphQL User Management API

**GraphQL API** for managing users.

---

## Technologies Used

- **Runtime Environment:** Node.js (ES Modules)
- **API Framework:** Apollo Server v4
- **Query Language:** GraphQL
- **Database:** SQLite (via `better-sqlite3`)
- **Utilities:** `uuid` for unique ID generation

---

## Key Features

- **User Registration:** Add new users with automatic email format validation and duplicate email checks.
- **Search & Filtering:** Fetch all users or search for specific ones using a `filter` argument (searches both names and emails).
- **User Deletion:** Permanently remove users from the database using their unique ID.
- **Error Handling:** Clear, descriptive error messages for invalid emails, non-existent users, or duplicate entries.
- **Data Persistence:** Data is stored in a local `users.db` file, ensuring it remains available after server restarts.

---

## Project Structure

* `src/db.js`: SQLite database configuration and table initialization.
* `src/typeDefs.js`: GraphQL schema definitions (Types, Queries, and Mutations).
* `src/resolvers.js`: Contains logic for data processing and SQL execution.
* `src/index.js`: The entry point that configures and starts the Apollo Server.

---

## Installation & Setup

Follow these steps to get the project running locally:

1.  **Clone or create the project directory.**
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Start the server:**
    ```bash
    npm start
    ```
    *The server will be live at: `http://localhost:4000`*

4.  **Test the API:**
    Open your browser and navigate to `http://localhost:4000` to access the **Apollo Sandbox**.

---

## Example Queries & Mutations

### 1. Add a New User
```graphql
mutation {
  addUser(name: "John Doe", email: "john@example.com") {
    id
    name
    email
  }
}
```

### 2. Get All Users
```graphql
query {
  users {
    id
    name
    email
  }
}
```

### 3. Filter Users (Search)
```graphql
query {
  users(filter: "John") {
    name
    email
  }
}
```

### 4. Delete a User
```graphql
mutation {
  deleteUser(id: "paste-user-id-here")
}
```