console.log("Starting NodeJS server for first time")
const fs = require('fs')

fs.writeFile("output.txt",'writing file' , (err) => {
    if(err){
        console.log("Error")
    }else{
        console.log('file updated')
    }
})

console.log(global)