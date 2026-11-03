# MT1-LABEXAM - Library Book Management

A lab exam project demonstrating Node.js built-in `http` routing, static file delivery with `fs`, and REST CRUD operations with Express. The two servers run independently and keep their data in memory as required.

## Requirements

- Node.js 18 or newer
- npm

## Setup

```sh
npm install
```

Open two terminals in this folder and start each server:

```sh
npm run start:http
```

```sh
npm run start:express
```

## HTTP server (port 3000)

- `GET /` - welcome HTML
- `GET /books` - sample books as JSON
- `GET /about` - application information
- `GET /home` - serves `public/index.html` using `fs.readFile`
- `POST /add-book` - accepts JSON `{ "id", "title", "author", "price" }`, stores it in the HTTP server's in-memory array, and returns 201

## Express API (port 4000)

- `GET /books` - list all books
- `GET /books/:id` - retrieve one book
- `POST /books` - create a book (returns 201)
- `PUT /books/:id` - replace a book's details
- `DELETE /books/:id` - delete a book

Book JSON fields: `title` (string), `author` (string), `price` (non-negative number), and `category` (string). `id` may be supplied on creation; otherwise the next available ID is assigned. The supplied ID used by the exam example is supported.

### Example create request

```sh
curl -X POST http://localhost:4000/books -H "Content-Type: application/json" -d '{"id":4,"title":"Clean Code","author":"Robert C. Martin","price":550,"category":"Programming"}'
```

The separate built-in HTTP server also supports the Part A create route:

```sh
curl -X POST http://localhost:3000/add-book -H "Content-Type: application/json" -d '{"id":4,"title":"Clean Code","author":"Robert C. Martin","price":550}'
```

The browser page at `http://localhost:3000/home` uses the Express API to list, add, edit, and delete books. Keep both servers running to use the page. If the browser blocks requests from a local file, open it through `/home` as described.

## Suggested API checks

Use EchoAPI or curl against `http://localhost:4000/books` with GET, POST, PUT, and DELETE. For example, update or delete a sample item with `/books/1`. Missing IDs return 404; invalid JSON data returns 400.

An importable EchoAPI/Postman Collection v2.1 is included at `api-tests/EchoAPI-Library-Books.postman_collection.json`. In EchoAPI, import that collection and send its requests in order: GET all, GET by ID, POST the exam's `Clean Code` sample, PUT book 1, then DELETE book 1. Start `expressApp.js` first. Capture your EchoAPI results for the submission evidence folder.

## Project structure

```text
MT1-LABEXAM/
|-- expressApp.js
|-- httpServer.js
|-- package.json
|-- api-tests/
|   `-- EchoAPI-Library-Books.postman_collection.json
|-- public/
|   `-- index.html
`-- screenshots/
    `-- README.md
```

Add screenshots of both servers and the API requests to `screenshots/` after running the project. The assignment's GitHub repository creation/push and student GitHub ID are account-specific submission steps; no credentials or account details are included here.
