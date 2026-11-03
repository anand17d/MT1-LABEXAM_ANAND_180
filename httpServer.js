import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3000;
const books = [
  { id: 1, title: 'The Alchemist', author: 'Paulo Coelho', price: 350, category: 'Fiction' },
  { id: 2, title: 'Atomic Habits', author: 'James Clear', price: 499, category: 'Self-help' },
  { id: 3, title: 'Clean Code', author: 'Robert C. Martin', price: 550, category: 'Programming' }
];

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }

  if (req.method === 'POST' && url.pathname === '/add-book') {
    let body = '';
    req.setEncoding('utf8');
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', () => {
      let book;
      try { book = JSON.parse(body); }
      catch {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        return res.end(JSON.stringify({ error: 'Invalid JSON request body' }));
      }
      const validId = Number.isInteger(book?.id) && book.id > 0;
      const validTitle = typeof book?.title === 'string' && book.title.trim();
      const validAuthor = typeof book?.author === 'string' && book.author.trim();
      const validPrice = typeof book?.price === 'number' && Number.isFinite(book.price) && book.price >= 0;
      if (!validId || !validTitle || !validAuthor || !validPrice) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        return res.end(JSON.stringify({ error: 'Required fields: positive integer id, title, author, and non-negative numeric price.' }));
      }
      if (books.some((item) => item.id === book.id)) {
        res.writeHead(409, { 'Content-Type': 'application/json; charset=utf-8' });
        return res.end(JSON.stringify({ error: 'A book with this id already exists.' }));
      }
      const newBook = { id: book.id, title: book.title.trim(), author: book.author.trim(), price: book.price };
      books.push(newBook);
      res.writeHead(201, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ message: 'Book added successfully', book: newBook }));
    });
    return;
  }

  if (req.method !== 'GET') {
    res.writeHead(405, { 'Content-Type': 'application/json; charset=utf-8', Allow: 'GET, POST, OPTIONS' });
    return res.end(JSON.stringify({ error: 'Method not allowed' }));
  }

  if (url.pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end('<!doctype html><html><head><meta charset="utf-8"><title>Library Book Management</title></head><body><h1>Welcome to the Library Book Management Application</h1><p>Browse books at <a href="/books">/books</a> or open the web app at <a href="/home">/home</a>.</p></body></html>');
  }
  if (url.pathname === '/books') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify(books, null, 2));
  }
  if (url.pathname === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Library Book Management application built with Node.js HTTP and FS modules.');
  }
  if (url.pathname === '/home') {
    const indexPath = path.join(__dirname, 'public', 'index.html');
    fs.readFile(indexPath, (error, data) => {
      if (error) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        return res.end('Unable to read the home page.');
      }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(data);
    });
    return;
  }
  res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify({ error: 'Route not found' }));
});

server.listen(PORT, () => console.log(`HTTP Server running at http://localhost:${PORT}`));
