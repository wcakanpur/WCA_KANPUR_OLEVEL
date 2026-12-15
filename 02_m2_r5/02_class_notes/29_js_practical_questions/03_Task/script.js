

let li_ele = document.querySelectorAll(".li")
console.log(li_ele)


li_ele.forEach((x)=>{
    // console.log(x,x.innerText)


    x.addEventListener("click",(e)=>{
        console.log(e.target,e.target.innerText)
        let temp = e.target
        console.log(temp.parentNode)


    })

})