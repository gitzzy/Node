const fs = require('fs')

console.log(''+fs.readFileSync('output.txt'))

fs.writeFileSync('output.txt','Data')
//Create dir
console.log(fs.readdirSync('/Users/devanshtyagi/Documents/Scaler/Node/myDir'))