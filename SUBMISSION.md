# Submission checklist

The project source and `package.json` are included. Finish the evidence and account-specific items below before submitting.

## Screenshots to capture

Save real screenshots from your own running session in `screenshots/`:

1. `http-server.png` - terminal showing `HTTP Server running at http://localhost:3000`.
2. `static-home.png` - browser showing `http://localhost:3000/home`.
3. `echoapi-crud.png` - EchoAPI showing successful GET, GET-by-ID, POST, PUT, and DELETE requests to `http://localhost:4000/books` (include status codes and responses). Import and run `api-tests/EchoAPI-Library-Books.postman_collection.json` to prepare the requests.
4. `github-commits.png` - GitHub repository page for `MT1-LABEXAM` showing its commit history.

Do not use placeholder or sample images as evidence; capture the actual running app and your own repository.

## GitHub submission

1. Create a GitHub repository named `MT1-LABEXAM` under your account.
2. From this directory, connect the repository and push the `main` branch:

   ```sh
   git remote add origin https://github.com/<your-username>/MT1-LABEXAM.git
   git push -u origin main
   ```

3. After later changes, use clear commit messages and push them.
4. Write your GitHub ID on the exam answer sheet.

The local project has Git history initialized. It is not yet connected to or pushed to GitHub.
