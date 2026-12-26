


// let dt = new Date()
// console.log("dt : ",dt)
// console.log("day",dt.getDay())
// console.log("date",dt.getDate())
// console.log("year",dt.getFullYear())
// console.log("months",dt.getMonth())
// console.log("hours",dt.getHours())


// let days = [
//     "Sunday",
//     "Monday",
//     "Tuesday",
//     "Wednesday",
//     "Thursday",
//     "Friday",
//     "Saturday"
// ];

// console.log(days[0]); // Sunday
// console.log(days[1]); // Monday
// console.log(days[2]); // Tuesday

// console.log(days[dt.getDay()]) // current day 



// let hours = dt.getHours();

// let minutes = dt.getMinutes();

// let seconds = dt.getSeconds();

// console.log(hours,minutes,seconds)


// let amp;

// if (hours >= 12) {
//     ampm = "PM";
// }
// else{
//     ampm = "AM"
// }

// if (hours > 12) {
//     hours = hours - 12;
// }

// if (hours == 0) {
//     hours = 12;
// }


// console.log(
//     "Today is: " + days[dt.getDay()] + ".\n" +
//     "Current time: " + hours + " " + ampm + " " +
//     minutes + ":" + seconds
// );











// let today = new Date();

// let day = today.toLocaleDateString("en-US", {
//     weekday: "long"
// });

// let time = today.toLocaleTimeString("en-US", {
//     hour: "numeric",
//     minute: "2-digit",
//     second: "2-digit",
//     hour12: true
// });

// console.log("Today is: " + day + ".");
// console.log("Current time: " + time);


































//     // <h2>Calculate Date Difference</h2>

//     // First Date:
//     // <input type="datetime-local" id="date1">

//     // <br><br>

//     // Second Date:
//     // <input type="datetime-local" id="date2">

//     // <br><br>

//     // <button onclick="calculate()">Calculate</button>

//     // <h3 id="result"></h3>

// function calculate() {

//             let d1 = document.querySelector("#date1").value;
//             let d2 = document.querySelector("#date2").value;

//             let date1 = new Date(d1);
//             let date2 = new Date(d2);

//             // Difference in milliseconds
//             let difference = Math.abs(date2 - date1);

//             // Convert into seconds
//             let seconds = Math.floor(difference / 1000);

//             // Calculate days
//             let days = Math.floor(seconds / 86400);

//             // Remaining seconds after days
//             seconds = seconds % 86400;

//             // Calculate hours
//             let hours = Math.floor(seconds / 3600);

//             // Remaining seconds after hours
//             seconds = seconds % 3600;

//             // Calculate minutes
//             let minutes = Math.floor(seconds / 60);

//             // Remaining seconds
//             seconds = seconds % 60;

//             // Display result
//             console.log(
//                 "Difference: " +
//                 days + " Days, " +
//                 hours + " Hours, " +
//                 minutes + " Minutes, " +
//                 seconds + " Seconds")

//         }






// setTimeout(fun_ref,delay) 

let test_btn = document.querySelector(".test-btn")
let test_btn2 = document.querySelector(".test-btn2")
console.log(test_btn)
console.log(test_btn2)

// let clr_timeout;
// test_btn.addEventListener("click",()=>{
//     console.log("test")
//     clr_timeout=setTimeout(()=>{
//         console.log("time out function")
//         // alert("timeout function")

//     },2000)

//     console.log("clr_timeout",clr_timeout)
//     console.log('code after timeout function')


// })


// test_btn2.addEventListener("click",()=>{
//     console.log("testting test btn 2")
//     clearTimeout(clr_timeout)
// })











let div = document.querySelector(".div-tag")
console.log(div)

// setInterval(funref,interval)

let clr_interval;
test_btn.addEventListener("click",()=>{
    console.log("test")

    clr_interval=setInterval(()=>{
        console.log("set interval function")
        div.innerHTML+=`<p> para graph from js </p>`
    },500)


})

test_btn2.addEventListener("click",()=>{
    clearInterval(clr_interval)
})