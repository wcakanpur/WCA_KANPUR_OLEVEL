

// --------------------------------- question 1 ----------------------------

let grow_btn = document.querySelector("#section1 button")
console.log(grow_btn)

let table = document.querySelector("#section1 table")
console.log(table)

grow_btn.addEventListener("click",(e)=>{
    console.log("test")

    let user_value = Number(prompt("Enter A Number : "))
    console.log(user_value,typeof user_value)

    for(let i = 1;i<=user_value;i++){
        console.log("i:",i)


        table.innerHTML+=`
            <tr>
                <td>${i}</td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
            </tr>
        `

    }

})



// ------------------------------------- Question 2 -------------------------------


let txt = document.querySelector("#section2 h2")
console.log(txt)

let size = 5;

let growing_intv = setInterval(()=>{

    // size++
    size = size + 1
    console.log("size ",size)

    txt.style.fontSize = size +"pt"

    if (size == 50){
        clearInterval(growing_intv)


        let shrinking_itv = setInterval(()=>{
            size = size -1
            console.log("size ",size)
            txt.style.fontSize=size+"pt"
            txt.style.color="blue"
            txt.innerText="Text Shrinking"


            if(size==5){
                clearInterval(shrinking_itv)
            }


        },100)


    }


},100)



// ------------------ questoin 3 --------------------------------------


prime_btn.addEventListener("click", () => {

    let start_value = Number(start_inp.value);
    let ending_value = Number(ending_inp.value);

    for(let i = start_value; i <= ending_value; i++){

        let check = 0;

        // Numbers less than 2 are not prime
        if(i < 2){
            continue;
        }

        // Check divisibility
        for(let n = 2; n < i; n++){

            if(i % n == 0){

                check = 1;
                break;

            }

        }

        if(check == 0){

            console.log(i, "is prime");
            ul_tag.innerHTML += `<li> ${i} </li>`

        }

    }

});


// ------------------------------ question 4 --------------------------------------


let img1 = document.querySelector("#section4 #img1")
console.log(img1)


img1.addEventListener("click",(e)=>{
    console.log("test")
    
    // img1.style.display="none"
    img1.classList.add("hidden")
    
})


// -------------------------- question 5 ---------------------------------------------


setInterval(()=>{

    let p_tag = document.querySelector("#section5 #para1")



        // Create Date object
        let today = new Date();

        // Get current day
        let day = today.getDay();

        // Store day names
        let days = [
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday"
        ];

        // Get current time
        let hours = today.getHours();
        let minutes = today.getMinutes();
        let seconds = today.getSeconds();
        let mili = today.getMilliseconds()

        // Convert 24-hour format to 12-hour format
        let ampm = "AM";

        if (hours >= 12) {
            ampm = "PM";
        }

        if (hours > 12) {
            hours = hours - 12;
        }

        if (hours == 0) {
            hours = 12;
        }

        // Display output
        p_tag.innerHTML =
            "Today is: " + days[day] + ".<br>" +
            "Current time: " + hours + " " + ampm + " " +
            minutes + ":" + seconds ;

},1000)





// ------------------------------- question 6 --------------------- 

// Select dropdown container

        // Show menu on mouse hover
        dropdown.addEventListener("mouseenter", function() {

            menu.style.display = "flex";

        });


        // Hide menu when mouse leaves
        dropdown.addEventListener("mouseleave", function() {

            menu.style.display = "none";

        });

        menu.addEventListener("click",(e)=>{
        dropdown.firstElementChild.innerText = e.target.innerText
        menu.style.display = "none";

        })