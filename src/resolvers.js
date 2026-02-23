import { v4 as uuidv4 } from "uuid";
import db from "./db.js";

export const resolvers = {
  Query: {
    users: (_, { filter }) => {
      if (filter) {
        const results = db.prepare(
          "SELECT * FROM users WHERE name LIKE ? OR email LIKE ?"
        ).all(`%${filter}%`, `%${filter}%`);

        if (results.length === 0) {
          throw new Error(`No users match filter: "${filter}"`);
        }
        return results;
      }
      return db.prepare("SELECT * FROM users").all();
    },
  },
  Mutation: {
    addUser: (_, { name, email }) => {
      const emailRegex = /\S+@\S+\.\S+/;

      if (!emailRegex.test(email)) {
        throw new Error("Invalid email format.");
      }

      const id = uuidv4();
      try {
        db.prepare("INSERT INTO users (id, name, email) VALUES (?, ?, ?)")
          .run(id, name, email);
        return { id, name, email };
      } catch (error) {
        if (error.message.includes("UNIQUE constraint failed")) {
          throw new Error("User with that email already exists.");
        }
        throw error;
      }
    },
    deleteUser: (_, { id }) => {
      const result = db.prepare("DELETE FROM users WHERE id = ?").run(id);
      if (result.changes === 0) throw new Error("User not found.");
      return `User with ID ${id} has been successfully deleted.`;
    },
  },
};