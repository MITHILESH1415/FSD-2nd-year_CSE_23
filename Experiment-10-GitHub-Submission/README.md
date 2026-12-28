# Experiment 10: Push the MongoDB + Express Project to GitHub

This experiment submits the completed Experiment 9 `student-api` project to GitHub.

## 1. Check .gitignore
The Experiment 9 project includes:
```gitignore
node_modules/
.env
.DS_Store
npm-debug.log*
```
Never upload passwords, API keys or database credentials.

## 2. Update README.md
The Experiment 9 project already includes a README with features, technologies, installation steps, endpoints and sample POST body. Replace `YOUR NAME` with your name.

## 3. Create a GitHub repository
- Sign in at https://github.com
- Select **New repository**.
- Enter a name such as `student-api`.
- Choose Public or Private as instructed by faculty.
- Do not initialize with a README if one already exists locally.

## 4. Push the Experiment 9 project
Open Terminal in the `Experiment-9-Student-REST-API` folder and run:
```bash
git init
git add .
git status
git commit -m "Initial commit: Student REST API"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/student-api.git
git push -u origin main
```
Replace the URL with your own repository URL.

If a remote is already configured, check it using `git remote -v`; do not add it again.

## 5. Verify submission
- Confirm `server.js`, `models/Student.js`, `package.json`, `package-lock.json`, `README.md` and `.gitignore` appear on GitHub.
- Confirm `node_modules` and `.env` are not uploaded.
- Open README.md on GitHub and check that it is readable.
- Copy the repository URL and submit it using the faculty-provided form.

For later updates:
```bash
git add .
git commit -m "Describe your changes"
git push
```
