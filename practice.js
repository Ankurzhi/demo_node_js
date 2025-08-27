const data = require("fs")
data.writeFileSync("hello.txt","hello Node.js")
data.readFile("hello.txt","utf-8",(err,data)=>{
    console.log(data)
})
data.appendFileSync("hello.txt","\n Practice makes perfect!")