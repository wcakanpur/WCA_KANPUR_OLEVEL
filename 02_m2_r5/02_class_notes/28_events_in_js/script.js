
console.log("Events In JS")

function fun1(){
    console.log("button clicked")
    alert("user clicked the button")

}

let box1 = document.querySelector(".box1")
console.log(box1)


// box1.addEventListener('click',fun1)


box1.addEventListener(
"click",function (){alert("function called")}
)


document.querySelector("#h1").addEventListener("click",function () {
    alert("h1 tag clicked")
})