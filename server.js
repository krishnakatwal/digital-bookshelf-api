/** Set up your Express application.
Use the express.json() middleware to parse request bodies.
Mount your book router at a base path, like /api/books.
Start the server on a specified port.
 */

import "./db/connection.js";
import express from "express";
import bookRoutes from "./routes/bookRoutes.js";

const app = express();
//Use the express.json() middleware to parse request bodies.
app.use(express.json());

// Mount the router at /api/books
app.use("/api/books", bookRoutes);

//Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
