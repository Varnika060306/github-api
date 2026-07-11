# GitHub User Activity CLI

A simple command-line tool that fetches a GitHub user's recent public
activity using the GitHub API and displays it in the terminal.

Built with plain Node.js, no external libraries.

## Project

Solution for the [GitHub User Activity](https://roadmap.sh/projects/github-user-activity)
project on roadmap.sh.

## Features

- Fetches recent activity for any GitHub user via the GitHub API
- Displays events in a readable format (pushes, stars, issues, pull requests, etc.)
- Reads the username as a command-line argument
- Handles errors gracefully (missing username, invalid username, API failures)

## Usage

```bash
node index.js <username>
```

Example:

```bash
node index.js torvalds
```

Output:
```bash
Pushed to torvalds/linux
PullRequestEvent on torvalds/GuitarPedal
Created torvalds/linux
```
## Requirements

- Node.js (v18 or higher, for built-in fetch)

## What I learned

- Making HTTP requests with async/await and fetch
- Parsing JSON responses
- Working with nested objects and optional chaining
- Handling errors with guard clauses
- Reading command-line arguments with process.argv
