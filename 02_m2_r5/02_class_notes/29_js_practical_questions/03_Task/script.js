

let li_ele = document.querySelectorAll(".li")
console.log(li_ele)

li_ele.forEach(function (ele){
    // console.log("ele : ",ele)


    ele.addEventListener("click",(x) => {
        // console.log("test")
        // console.log("x target ",x.target)
        // console.log("x currentTarget",x.currentTarget)

    li_ele.forEach(function (li_child){
        console.log("li-child ",li_child)
        li_child.children[0].classList.add("display")
    })

        let box = x.currentTarget
        console.log("box",box,box.children[0])



        box.children[0].classList.toggle("display")

    })
})








// li_ele.forEach((x)=>{
//     console.log(x,x.innerText)


//     x.addEventListener("click",(e)=>{
//         console.log(e,e.target,e.target.tagName)
//         let temp = e.target.parentNode
//         console.log('temp ',temp,temp.tagName)

//         if (temp.tagName == "DIV"){
//             console.log("div tag")
//             temp.classList.toggle("display")
//         }
//         else{
//             e.target.children[0].classList.toggle("display")
//         }
//     })

// })





