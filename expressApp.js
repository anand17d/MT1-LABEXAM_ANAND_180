import express from 'express';

const app = express();
const PORT = 4000;
// The web page is served by the separate HTTP server on port 3000.
// Allow that origin to call this API from the browser.
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:3000');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});
app.use(express.json());

let books = [
  { id: 1, title: 'The Alchemist', author: 'Paulo Coelho', price: 350, category: 'Fiction' },
  { id: 2, title: 'Atomic Habits', author: 'James Clear', price: 499, category: 'Self-help' },
  { id: 3, title: 'Clean Code', author: 'Robert C. Martin', price: 550, category: 'Programming' }
];

function validateBook(data) {
  const errors = [];
  if (!data || typeof data !== 'object' || Array.isArray(data)) return ['Request body must be a JSON object.'];
  for (const field of ['title', 'author', 'category']) {
    if (typeof data[field] !== 'string' || !data[field].trim()) errors.push(`${field} is required and must be a non-empty string.`);
  }
  if (typeof data.price !== 'number' || !Number.isFinite(data.price) || data.price < 0) errors.push('price is required and must be a non-negative number.');
  return errors;
}

app.get('/', (_req, res) => res.json({ message: 'Library Book Management API', endpoints: ['/books', '/books/:id'] }));
app.get('/books', (_req, res) => res.json(books));
app.get('/books/:id', (req, res) => {
  const book = books.find((item) => item.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.json(book);
});
app.post('/books', (req, res) => {
  const errors = validateBook(req.body);
  if (errors.length) return res.status(400).json({ error: 'Invalid book data', details: errors });
  const requestedId = req.body.id;
  const id = Number.isInteger(requestedId) && requestedId > 0
    ? requestedId
    : Math.max(0, ...books.map((book) => book.id)) + 1;
  if (books.some((book) => book.id === id)) return res.status(409).json({ error: 'A book with this id already exists' });
  const book = { id, title: req.body.title.trim(), author: req.body.author.trim(), price: req.body.price, category: req.body.category.trim() };
  books.push(book);
  res.status(201).json({ message: 'Book added successfully', book });
});
app.put('/books/:id', (req, res) => {
  const index = books.findIndex((book) => book.id === Number(req.params.id));
  if (index < 0) return res.status(404).json({ error: 'Book not found' });
  const errors = validateBook(req.body);
  if (errors.length) return res.status(400).json({ error: 'Invalid book data', details: errors });
  books[index] = { id: books[index].id, title: req.body.title.trim(), author: req.body.author.trim(), price: req.body.price, category: req.body.category.trim() };
  res.json({ message: 'Book updated successfully', book: books[index] });
});
app.delete('/books/:id', (req, res) => {
  const index = books.findIndex((book) => book.id === Number(req.params.id));
  if (index < 0) return res.status(404).json({ error: 'Book not found' });
  const [book] = books.splice(index, 1);
  res.json({ message: 'Book deleted successfully', book });
});
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.use((error, _req, res, _next) => {
  if (error instanceof SyntaxError && 'body' in error) return res.status(400).json({ error: 'Invalid JSON request body' });
  console.error(error);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => console.log(`Express Server running at http://localhost:${PORT}`));
