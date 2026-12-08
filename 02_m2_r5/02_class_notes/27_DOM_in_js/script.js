

// 1 how to select elm in js


// 1. using getElementById

// console.log(document.getElementById("div1"))


// let div = document.getElementById("div1")
// console.log(div,typeof div)
// console.log(div.textContent)
// div.style.color="red"
// div.style.backgroundColor="black"

// 1.2 using getElementByClassName

// let div = document.getElementsByClassName("para")
// console.log(div)

// console.log(Array.from(div))

// let array_div = Array.from(div)
// console.log("array_div :",array_div,typeof array_div)

// console.log(array_div[1])


// for(let i = 0 ; i < array_div.length ; i++){
//     console.log(array_div[i])
//     array_div[i].style.color="green";
//     array_div[i].textContent="new text from js"
// }

// for (let i of array_div){
//     console.log(i)
// }



// let p = document.getElementsByClassName('para')
// console.log(p,typeof p)

// 1.3 using getElemetByTagName

// let div = document.getElementsByTagName("body")
// console.log(div)

// 1.4 using query selector 

// let div = document.querySelector("#head1")
// console.log(div)
// div.textContent="new text from js"

// 1.5 query selector all

// let div = document.querySelectorAll(".para")
// console.log(div)
 









// 2. how to extract data from selected elements


// 2.1 text data


// let h1 = document.querySelector("#head1")
// console.log("h1 : ",h1)

// let data ;

// // a using textcontent
// data = h1.textContent
// console.log(data,typeof data , data.length)

// // b using innerText
// data = h1.innerText
// console.log(data , typeof data , data.length)

// // c using innerHTML

// let div = document.querySelector("#div1")
// console.log(div)

// data = div.innerHTML
// console.log(data,typeof data, data.length)



// 2.2 attribute data



// let p = document.querySelector(".para")
// console.log(p)

// // a. attributes

// let data = p.attributes
// console.log(data,typeof data , data.length)

// // b. getAttribute

// data = p.getAttribute("class")

// console.log(data,typeof data, data.length)

// // c. setAttribute

// p.setAttribute("id","new-id-from-js")

// console.log(p.getAttribute("id"))
// console.log(p.attributes)


// let li = document.querySelectorAll(".li")

// // console.log(li)

// let arr = Array.from(li)

// console.log(arr)


// for (let i = 0; i < arr.length ; i++){
//     console.log(i,arr[i])
// }

// for (let i of arr){
    
//     if (i.getAttribute("class")=="li li3"){
//         console.log(i)
//     }
// }



// 2.3 parent nodes

// let a = document.querySelector("#link1")
// console.log(a)

// a. parentNode

// let temp;

// temp = a.parentNode

// temp.style.color="red"

// console.log(temp)
// console.log(temp.parentNode)

// b. parenElement

// temp = a.parentElement

// console.log(temp)
// console.log(temp.parentElement.parentElement)

// 2.4 child nodes


// let div = document.querySelector("#div1")
// console.log(div)

// // a. child Nodes

// let temp;
// temp = div.childNodes
// console.log(temp)

// // b. children

// temp = div.children
// console.log(temp)

// 2.5 siblings

// let para1 = document.querySelector("#para1")
// console.log(para1)

// let temp;

// // a. nextElementSibling

// temp = para1.nextElementSibling
// console.log(temp)
// console.log(temp.nextElementSibling.textContent)

// // b. nextSibling

// temp = para1.nextSibling
// console.log(temp)

// previousElementSibling , previousSibling


// 3. classList

// let p = document.querySelector("#para1")
// console.log(p)

// console.log(p.classList)

// p.classList.add("new-class-from-js")

// console.log(p.classList)

// p.classList.remove("para")
// console.log(p.classList)


// let a = p.classList.contains("para")
// console.log(p.classList)
// console.log(a)


// toggle - 


// 4. creating elements



// let label = document.createElement("label")
// console.log(label)

// label.textContent="new text from js"

// label.setAttribute("id","id1 new-id")
// label.classList.add("class1")
// label.classList.add("new-class")

// console.log(label)


// let li = document.querySelector("#div1")
// console.log(li)

// li.appendChild(label)








// let ul = document.querySelector("#ul1")

// let ask = Number(prompt("enter a number : "))

// for(let i = 1;i<=ask;i++){
//     let li = document.createElement("li")
//     li.setAttribute("id","li-tag")
//     li.classList.add("li-item")
//     li.innerText=`${i} : list data from js`

//     ul.appendChild(li)
// }



// let section = document.querySelector("#section1")

// for(let i = 1;i<=50;i++){

//     section.innerHTML+=`
//       <div class="box" id="box1">
//             <h1>heading ${i} from js</h1>
//             <p>
//                 Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem sunt saepe veritatis enim, magnam ex adipisci ipsum provident. Ex vitae officia reiciendis at ab natus doloremque et obcaecati.
//             </p>
//             <a href="">click button</a>
//     </div>`
// }


// let ul = document.querySelector("#ul1")
// console.log(ul)

// for(let i =1 ;i<=10;i++){

// ul.innerHTML+=`<li> ${i} : li from javascript </li>`
// }




// for(let i = 1;i<=400;i++){


// let div = document.createElement("div")

// let h1 = document.createElement("h1")
// h1.innerText=`heading ${i} from js`

// let p = document.createElement("p")
// p.innerText="Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem sunt saepe veritatis enim, magnam ex adipisci ipsum provident. Ex vitae officia reiciendis at ab natus doloremque et obcaecati."

// let a = document.createElement("a")
// a.innerText="click btn"

// div.appendChild(h1)
// div.appendChild(p)
// div.appendChild(a)
// console.log(div)
// div.classList.add("box")

// section.appendChild(div)
// }


// 5. ways to insert elements


// let parent = document.querySelector("#main1")
// console.log(parent)

// let ele = document.createElement("div")
// ele.innerText="div tag from js"
// console.log(ele)


// parent.appendChild(ele)

// 1. insertBefore

// console.log(parent.children[2])

// parent.insertBefore(ele,parent.children[2])

// 2. prepend

// parent.prepend(ele)


// 3. insertAdjacent -  Element,HTMl,Text
// ele = "<span> this is span tag from js </span>"
// parent.insertAdjacentHTML("afterend",ele)


// 4. replaceWith 

// let ch = document.querySelector("#h1")
// ch.replaceWith(ele)

// parent.children[0].replaceWith(ele)

// 5. remove
// parent.removeChild(parent.children[0])






