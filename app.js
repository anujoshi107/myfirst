

// const names = require("./1.js")
// require("./2.js")
// console.log(__dirname)
const { readFile, writeFile} = require("fs");
readFile(
   "C:/Users/anujj/shell-project/C-SHELL-/.vscode/learnnode/first.txt",
   (err,result) => {
    if(err){
        console.log(err);
        return;
    }
    const first = result; 
   }
)
readFile(
   "C:/Users/anujj/shell-project/C-SHELL-/.vscode/learnnode/second.txt",
   (err,result) => {
    if(err){
        console.log(err);
        return;
    }
    const second = result; 
   }
)
writeFile(
    "C:/Users/anujj/shell-project/C-SHELL-/.vscode/learnnode/mine.txt",
    `the content is ${first} and ${second}`,
    (err,result) => {
        if(err){
            console.log(err);
            return err;
        }
        console.log(result);
    }
)

