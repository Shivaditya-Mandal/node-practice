const os = require('os')
//info about the user

const user = os.userInfo()
console.log(user)

// this returns the system up time in seconds
console.log(`the system up time is ${os.uptime}`)

const currentOS = {
    name:os.type(),
    release:os.release(),
    totalMem:os.totalmem(),
    freeMem:os.freemem(),
}
console.log(currentOS)