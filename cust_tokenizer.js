//JUST TRIED MAKING A CUSTOM TOKENIZER WHICH WORKS ON THE ASCII VALUES
const encode=(input)=>{
    //here i am passing a input string
    const arr=input.split(/(\s+)/);
    const ans=[]
    for(let i=0;i<arr.length;i++){
        let str=arr[i];
        let ascii="";
        for(let j=0;j<str.length;j++){
            let ch=str[j];
            ascii+=((ch.charCodeAt()+100)).toString();
        }
        ans.push(ascii);
    }
    return ans;

}
const decode=(inputTokArr)=>{
    //here i am passing a input array containing tokens
    //we have to converts tokens back into the string
    let arrString="";
    for(let i=0;i<inputTokArr.length;i++){
        let str="";
        let num=inputTokArr[i].toString();
        for(let j=0;j<num.length;j+=3){
            str+=String.fromCharCode((Number((num.slice(j,j+3)))-100));   
        }
        arrString+=str;
    }
    return arrString;
}

export {encode,decode};
