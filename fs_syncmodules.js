const{readFileSync , writeFileSync } = require('fs')

const first = readFileSync('./content/subfolder/first.txt', 'utf-8')
const second = readFileSync('./content/subfolder/second.txt', 'utf-8')

// console.log(first , second)

// writeFileSync('./content/result-sync.txt', `here is the result ${first}, ${second}`) // overwrites on the file 
writeFileSync('./content/result-sync.txt', `here is the result ${first}, ${second}`, {flag :'a'}) // this appends