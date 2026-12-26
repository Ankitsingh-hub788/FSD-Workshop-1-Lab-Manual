
const http = require('http');

// Create HTTP server
const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });

    res.write('<h1>Welcome to Node.js HTTP Server</h1>');
    res.write('<p>This is Experiment 3.</p>');

    res.end();
});

// Start server on port 3000
server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
