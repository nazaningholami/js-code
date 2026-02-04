function deleteWhiteSpace(text){
let srart = 0;
let end = text.length-1;
for(let i = 0; i<text.length; i++){
    if(text[i]!==''){
        srart = i;
        break;
    }
}

for(let i = text.length-1;i>=0;i--){
    if(text[i]!==''){
        end = i;
        break;
    }
    return result(srart,end+1)
}
 const result = deleteWhiteSpace(" HI JS ")
 }