import { encode,decode } from "./cust_tokenizer.js";

let inputString="Hey there i  am kunal";

let ans=encode(inputString);
console.log(ans);

let back=decode(ans);
console.log(back);
