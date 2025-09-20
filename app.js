const http = require('http')
const port = 8080
const server = http.createServer((req,res) => {
    console.log()
});

server.listen(port,() => {
    console.log(`Server started on  : http://localhost:/${port}`)
})