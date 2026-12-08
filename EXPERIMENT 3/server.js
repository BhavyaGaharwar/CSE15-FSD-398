
const http = require("http");

const server = http.createServer((req, res) => {

    // Set status code
    res.statusCode = 200;

    // Set response headers
    res.setHeader("Content-Type", "text/plain");

    // Send response
    res.write("Hello World");
    res.end();

});

// Start server
server.listen(3000, () => {
    console.log("Server running on port 3000");
});
