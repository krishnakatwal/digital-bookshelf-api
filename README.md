                                                Reflection Questions
### Why is it beneficial to separate your routes, models, and database connection into different directories?

Separating routes, models, and database connections into different directories is beneficial because it keeps your project organized, maintainable, scalable, reusable, and clear.

### What is the difference between PUT and PATCH HTTP methods, and which one does your PUT /:id endpoint more closely resemble?

PUT replaces the whole resource with the new data. Any fields not included may be removed whereas PATCH updates only the fields you provide, leaving the others unchanged.

The  PUT /:id endpoint more closely resembles a PATCH request.it only updates the fields provided in req.body and leaves the other fields unchanged.


### In the DELETE route, what is a good practice for the response you send back to the client after a successful deletion? Should you send the deleted object, a simple success message, or something else? Why?

In the DELETE route, a good practice for the response sent back to the client after a successful deletion is to send a simple success message. It clearly confirms the deletion to the client and keeps the response lightweight and fast.

For example:

    res.status(200).json({ message: `Book with ID ${id} deleted successfully` });