
console.log("01 javascript task")


// 1.
// let img1 = document.querySelector("#img1")
// console.log(img1)


// img1.addEventListener("click",(e)=>{
//     console.log("test")
//     // img1.style.display="none"

//     img1.classList.add("hidden")
    
// })


// 2.

// let img2 = document.querySelector("#img2")

// let btn = document.querySelectorAll("#section2 .btn")
// console.log(btn)


// btn.forEach(function (e){

//     e.addEventListener("click",(x)=>{

//         if (x.target.innerText=="show"){
     
//             img2.classList.add("show")
//             img2.classList.remove("hidden")
//         }
//         else{
 
//             img2.classList.add("hidden")
//             img2.classList.remove("show")
//         }

//     })

// })


// 3.

let img3 = document.querySelector("#img3")

let btn = document.querySelector("#section3 .btn")
console.log(btn)



btn.addEventListener("click",(i)=>{
    console.log("test")
    img3.classList.toggle("hidden")

})


// let count = 0
// btn.addEventListener("click",(i)=>{
//     // console.log("test")
//     count = count+1
//     console.log("count : ",count)

//     if (count%2==0){
//         console.log("image show")
//             img3.classList.add("show")
//             img3.classList.remove("hidden")
//              btn.innerText="Hide"
//     }
//     else{
//         console.log("image remove")
//             img3.classList.add("hidden")
//             img3.classList.remove("show")
//             btn.innerText="Show"
//     }
// })