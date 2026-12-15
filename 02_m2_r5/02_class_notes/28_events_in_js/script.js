
console.log("Events In JS")

// function fun1(){
//     console.log("button clicked")
//     alert("user clicked the button")

// }

// let box1 = document.querySelector(".box1")
// console.log(box1)


// box1.addEventListener('click',fun1)


// box1.addEventListener(
// "click",function (){alert("function called")}
// )


// document.querySelector("#h1").addEventListener("click",function () {
//     alert("h1 tag clicked")
// })


// event with normal func
// let box1 = document.querySelector(".box1")
// let box2 = document.querySelector(".box2")

// box1.addEventListener("click",function (e) {

//     console.log("box1 clicked")
//     console.log("e : ",e)
//     console.log(e.target)
//     console.log(e.target.textContent)
//     console.log(e.target.attributes)
//  })

// event with arrow function

// box2.addEventListener("click",(a)=>{
// console.log("box2 clicked")
// console.log(a)
// console.log(a.target)
// console.log(a.target.parentNode)
// console.log(a.target.attributes)

// let temp = a.target.nextElementSibling
// temp.style.display="none"
// console.log(temp)

// a.target.style.backgroundColor="red"

// })



// let parent = document.querySelector("#section1")
// console.log(parent)

// let ele = parent.children
// console.log(ele)

// let ele_arr = Array.from(ele)
// console.log(ele_arr)


// ele_arr.forEach(function (a,b){
// a.addEventListener("click",(i)=>{
//     console.log(i)
//     i.target.style.backgroundColor="green"
// })})



// for(let i of ele_arr){
//     // console.log("i :",i)
//     i.addEventListener("click",()=> {
//         console.log(i,i.textContent)
//         i.style.backgroundColor="red"
//     })
// }



let section=document.querySelector("#section1")

let ele=section.children

let ele_array = Array.from(ele)
console.log(ele_array)

// function fun1(x){
//     x.style.color="black"
// }


// for(let i of ele_array){
//     console.log("i:",i)

//     fun1(i)
// }


ele_array.forEach(function (x){
    console.log("x:",x)
    x.style.color="red"
})




// console.log(ele_array[2])