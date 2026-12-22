
// section 1

// let inp1 = document.querySelector("#inp1")
// // console.log(inp1)

// let btn1 = document.querySelector("#btn1")
// console.log(btn1)

// let p1 = document.querySelector("#para1")
// console.log(p1)

// btn1.addEventListener("click",()=>{
//     console.log("test")
//     let inp_value = Number(inp1.value)
//     console.log(inp_value,typeof inp_value)

//     if(inp_value%2==0){
//         console.log("even")
//         p1.innerText = `${inp_value} is a even number`
//     }
//     else{
//     console.log("odd")
//         p1.innerText = `${inp_value} is a odd number`
//     }



// })

// section2

// let inp_tag = document.querySelector("#section2 input")
// console.log(inp_tag)

// let spn_tag = document.querySelector("#section2 span")
// console.log(spn_tag)

// let btns=document.querySelectorAll("#section2 button")
// console.log(btns)

// btns.forEach(function (btn_tag){
//     console.log(btn_tag)

//     btn_tag.addEventListener("click",(e)=>{
//         console.log("test")
//         let clicked_btn = e.target
//         console.log(clicked_btn,clicked_btn.getAttribute("id"))

//         if(clicked_btn.getAttribute("id")=="btn1"){
//             console.log("odd/eve btn")

//             let inp_value = inp_tag.value
//             console.log("inp_tag_value",inp_value)

//             if(inp_value%2==0){
//                 spn_tag.innerText = `${inp_value }: even`
//             }
//             else{
//                 spn_tag.innerText = `${inp_value }: odd`
//             }



//         }
//         else{
//             console.log("+ve / -ve btn")
//             let inp_value = inp_tag.value
//             console.log("inp_tag_value",inp_value)


//             if(inp_value>0){
//                spn_tag.innerText = `${inp_value }: +ve`
//             }
//             else if (inp_value<0){
//                   spn_tag.innerText = `${inp_value }: -ve`
//             }
//             else{
//                    spn_tag.innerText = `${inp_value }: zero`
//             }

//         }
        
//     })

// })



// section3


// let inp_tag1 = document.querySelector(".container #inp1 ")
// let inp_tag2 = document.querySelector(".container #inp2 ")
// console.log(inp_tag1)
// console.log(inp_tag2)

// let btn_tag1 = document.querySelector(".container button")
// console.log(btn_tag1)

// let span_tag = document.querySelector(".container span")
// console.log(span_tag)

// btn_tag1.addEventListener("click",(e)=>{
//     console.log('test')

//     let inp1_value = Number(inp_tag1.value)
//     let inp2_value = Number(inp_tag2.value)
//     console.log(inp1_value)
//     console.log(inp2_value)

//     if(inp1_value>inp2_value){
//         span_tag.innerText= `${inp1_value} is greater than ${inp2_value}`
//     }
//     else if (inp1_value<inp2_value){
//         span_tag.innerText = `${inp2_value} is greater than ${inp1_value}`
//     }
//     else{
//         span_tag.innerText = "both are equal"
//     }


// })



