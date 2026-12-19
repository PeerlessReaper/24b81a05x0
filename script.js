let btn=document.getElementById('btn')
let inc=document.getElementById('in')
let c=0
btn.addEventListener('click',()=>{
    c+=1
    inc.innerText=`Count is ${c}`;
})