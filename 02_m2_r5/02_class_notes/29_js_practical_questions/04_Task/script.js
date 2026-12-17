

let inp1 = document.querySelector("#inp1")
// console.log(inp1)

let btn1 = document.querySelector("#btn1")
console.log(btn1)

let p1 = document.querySelector("#para1")
console.log(p1)

btn1.addEventListener("click",()=>{
    console.log("test")
    let inp_value = Number(inp1.value)
    console.log(inp_value,typeof inp_value)

    if(inp_value%2==0){
        console.log("even")
        p1.innerText = `${inp_value} is a even number`
    }
    else{
    console.log("odd")
        p1.innerText = `${inp_value} is a odd number`
    }



})