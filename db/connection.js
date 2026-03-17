/**In the db/ directory, create a connection.js file.
In this file, use mongoose.connect() to establish a connection to your database using the URI from your .env file. Export your connection logic.
In server.js, require and execute your database connection.
 */

import mongoose from "mongoose";
import 'dotenv/config'; // Loads .env automatically

//connection string from environment variables
/**process.env is an object in Node.js that stores environment variables. */
const connectionString = process.env.MONGOS_URI;

// connect to MongoDB using mongoose
mongoose
  .connect(connectionString)
  .then(() => console.log("Successfully connected to MongoDB!"))
  .catch((err) => console.error("Connection error", err));
