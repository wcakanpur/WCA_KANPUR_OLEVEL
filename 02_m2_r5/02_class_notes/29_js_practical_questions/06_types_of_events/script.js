

// ===================================
// 1. MOUSE EVENTS
// ===================================

// click
document.querySelector("#clickBtn").addEventListener("click", function () {
    document.querySelector("#clickOutput").textContent =
        "Button clicked!";
});


// dblclick
document.querySelector("#doubleBtn").addEventListener("dblclick", function () {
    document.querySelector("#doubleOutput").textContent =
        "Button double-clicked!";
});


// mousedown
document.querySelector("#downBtn").addEventListener("mousedown", function () {
    document.querySelector("#downOutput").textContent =
        "Mouse button pressed!";
});


// mouseup
document.querySelector("#upBtn").addEventListener("mouseup", function () {
    document.querySelector("#upOutput").textContent =
        "Mouse button released!";
});


// mouseover
document.querySelector("#overBox").addEventListener("mouseover", function () {
    document.querySelector("#overOutput").textContent =
        "Mouse entered the box!";
});


// mouseout
document.querySelector("#outBox").addEventListener("mouseout", function () {
    document.querySelector("#outOutput").textContent =
        "Mouse left the box!";
});


// mousemove
document.querySelector("#moveBox").addEventListener("mousemove", function (e) {
    document.querySelector("#moveOutput").textContent =
        `X: ${e.offsetX}, Y: ${e.offsetY}`;
});


// ===================================
// 2. KEYBOARD EVENTS
// ===================================

// keydown
document.querySelector("#keyDownInput").addEventListener("keydown", function (e) {
    document.querySelector("#keyDownOutput").textContent =
        `Key pressed: ${e.key}`;
});


// keyup
document.querySelector("#keyUpInput").addEventListener("keyup", function (e) {
    document.querySelector("#keyUpOutput").textContent =
        `Key released: ${e.key}`;
});


// ===================================
// 3. FORM AND INPUT EVENTS
// ===================================

// input
document.querySelector("#inputDemo").addEventListener("input", function () {
    document.querySelector("#inputOutput").textContent =
        `You typed: ${this.value}`;
});


// change
document.querySelector("#changeDemo").addEventListener("change", function () {
    document.querySelector("#changeOutput").textContent =
        `Selected course: ${this.value}`;
});


// focus
document.querySelector("#focusDemo").addEventListener("focus", function () {
    document.querySelector("#focusOutput").textContent =
        "Input field is focused!";
});


// blur
document.querySelector("#blurDemo").addEventListener("blur", function () {
    document.querySelector("#blurOutput").textContent =
        "Input field lost focus!";
});


// submit
document.querySelector("#submitDemo").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.querySelector("#nameInput").value;

    document.querySelector("#submitOutput").textContent =
        `Hello, ${name}! Form submitted successfully.`;
});


// ===================================
// 4. CLIPBOARD EVENTS
// ===================================

// copy
document.querySelector("#copyDemo").addEventListener("copy", function () {
    document.querySelector("#copyOutput").textContent =
        "Text copied!";
});


// cut
document.querySelector("#cutDemo").addEventListener("cut", function () {
    document.querySelector("#cutOutput").textContent =
        "Text cut!";
});


// paste
document.querySelector("#pasteDemo").addEventListener("paste", function () {
    document.querySelector("#pasteOutput").textContent =
        "Text pasted!";
});


// ===================================
// 5. OTHER EVENTS
// ===================================

// contextmenu
document.querySelector("#contextBox").addEventListener("contextmenu", function (e) {
    e.preventDefault();

    document.querySelector("#contextOutput").textContent =
        "Right-click detected! Default menu prevented.";
});


// select
document.querySelector("#selectDemo").addEventListener("select", function () {
    document.querySelector("#selectOutput").textContent =
        "Text selected!";
});
