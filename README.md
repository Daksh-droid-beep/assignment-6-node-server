# Assignment 6 Node Server

A simple Node.js static server project demonstrating basic routing, static asset serving, and styled HTML pages.

## Features

- Built with Node.js `http` module
- Clean route handling for `/`, `/home`, `/about`, `/contact`
- Static file serving for CSS assets under `/public`
- Custom 404 page for unsupported routes
- Responsive page layout and modern styling

## Files

- `server.js` - starts the HTTP server and forwards requests to the router
- `routes/router.js` - handles routing and serves HTML/CSS files
- `package.json` - project metadata and start script
- `pages/` - HTML content for the site pages
- `public/css/style.css` - site styling

## Getting Started

1. Install Node.js if needed: https://nodejs.org/
2. Open a terminal in the project folder
3. Run:

```bash
npm install
npm start
```

4. Open `http://localhost:3000` in a browser

## Notes

- The server listens on port `3000` by default.
- You can set a custom port using `PORT` environment variable, for example:

```bash
PORT=4000 npm start
```

## License

MIT
