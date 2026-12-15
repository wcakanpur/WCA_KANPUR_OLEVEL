



let btn = document.querySelectorAll("#box1 .btn")
console.log(btn)

btn.forEach((a)=>{
// console.log("a : ",a)
let h1 = document.querySelector("#head-1")
a.addEventListener('click', (x)=>{
let h1_data = Number(h1.innerText)
    // console.log("recent value : ",h1_data,typeof h1_data)
    // console.log("h1 :",h1)
    // console.log("test",x.target)

    let data = x.target.innerText
    if(data == "-"){
        // console.log("decrement")
        h1_data=h1_data-1
        // console.log(h1_data,typeof h1_data)
        h1.innerText=h1_data
        
    }
    else{
        // console.log("increment")
        h1_data=h1_data+1
        // console.log(h1_data,typeof h1_data)
        h1.innerText=h1_data
    }
})

})