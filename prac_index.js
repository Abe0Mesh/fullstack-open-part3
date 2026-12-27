console.log('hello world')

const http = require('http')

let notes = [
    {
        id: "1",
        content: "HTM is easy",
        important: true
    },
    {
        id: "2",
        content: "Browser can only execute JS",
        important: false
    },
    {
        id: "3",
        content: "GET and POST are the most important methods of http protacal",
        important: true
    }

]







const app = http.createServer((request, response) => {
    // creates serer + event handlers
    response.writeHead(200, {'Content-Type': 'application/json'})
    response.end(JSON.stringify(notes))
})

const PORT = 3001
app.listen(PORT)
console.log(`Server running on port ${PORT}`)
