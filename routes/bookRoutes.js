/**Use express.Router() to create a new router instance.
Implement the five core CRUD endpoints on this router:
Create: POST / - Creates a new book using the data in req.body.
Read All: GET / - Retrieves all books from the database.
Read One: GET /:id - Retrieves a single book by its _id.
Update: PUT /:id - Updates a book by its _id using the data in req.body.
Delete: DELETE /:id - Deletes a book by its _id.
Use async/await and try...catch blocks in all routes to handle errors.
Export the router. */

import express from "express";
import Book from "../models/Book.js";

const router = express.Router();

//Create: POST / - Creates a new book using the data in req.body.
router.post('/', async (req, res) => {
  try {
    // use the Book  model to validate the request body
    // then create a new document and save it to the database
    const newBook = await Book.create(req.body);
    console.log(newBook);
    //// status 201 means we created a resource successfully
    res.status(201).json(newBook);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Read All: GET / - Retrieves all books from the database.
router.get('/', async (req, res) => {
  try {
    // retrieve all documents from the books collection
    const books = await Book.find({});
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /books/:id - Read a single book by its _id
router.get('/:id', async (req, res) => {
  try {
    //  // store the parameter in a convenient variable called id
    const id = req.params.id;
    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }
    res.json(book); // Return the book
  } catch (error) {
    res.status(500).json({ error: error.message }); // Handle errors
  }
});
//Update: PUT /:id - Updates a book by its _id using the data in req.body.
router.put('/:id', async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(
      // ID of the book to update
      req.params.id,
      // New data from request body
      req.body,
      // Return the updated document
      { new: true },
    );
    if (!updatedBook) {
      return res.status(404).json({ error: "Book not found" });
    }
    res.json(updatedBook);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

//Delete: DELETE /:id - Deletes a book by its _id.
router.delete('/:id', async (req, res) => {
  try {
    const id = req.params.id;

    const deletedBook = await Book.findByIdAndDelete(id);
    // pass the id to the method for finding and deleting a document
    if (!deletedBook) {
      return res.status(404).json({ message: `No product with ${id} found` });
    }
    res
      .status(200)
      .json({ message: `Product with ${id} deleted successfully` });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

//Export the router.
export default router;
