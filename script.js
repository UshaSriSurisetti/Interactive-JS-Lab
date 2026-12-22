// ==========================================
// MODULE 1: VARIABLES AND SCOPE
// ==========================================

// Global Scope

const canteenName = "Campus Canteen";

function exploreScope() {

// Function Scope

var foodName = "Veg Fried Rice";

let price = 80;

const quantity = 2;


// Demonstrating var

var exampleVar = 10;

var exampleVar = 20;

exampleVar = 30;


// Demonstrating let

let exampleLet = 10;

exampleLet = 20;


// Demonstrating const

const exampleConst = 10;


console.log("var value: " + exampleVar);

console.log("let value: " + exampleLet);

console.log("const value: " + exampleConst);


// Block Scope

if (true) {

    let discount = 50;

    const gst = 5;

    console.log("Block discount: " + discount);

    console.log("Block GST: " + gst);

}


// Lexical Scope

function outerFunction() {

    let total = 500;

    function innerFunction() {

        console.log("Lexical Scope Total: " + total);

    }

    innerFunction();

}


outerFunction();


console.log("Canteen Name: " + canteenName);

console.log("Food Name: " + foodName);

console.log("Price: " + price);

console.log("Quantity: " + quantity);


document.getElementById("scopeOutput").innerHTML =

    "Canteen Name: " + canteenName +

    "<br>Food Item: " + foodName +

    "<br>Price: ₹" + price +

    "<br>Quantity: " + quantity +

    "<br>Check Console for scope demonstrations.";

}

document.getElementById("scopeBtn").addEventListener("click", exploreScope);

// ==========================================
// MODULE 2: FUNCTIONS
// ==========================================

// A. Function Declaration

function showDeclaration() {

document.getElementById("functionOutput").innerHTML =

    "Function Declaration executed successfully.";

}

document.getElementById("declarationBtn").addEventListener("click", showDeclaration);

// B. Function Expression

const expressionFunction = function() {

document.getElementById("functionOutput").innerHTML =

    "Function Expression executed successfully.";

};

document.getElementById("expressionBtn").addEventListener("click", expressionFunction);

// C. Arrow Function

const arrowFunction = () => {

document.getElementById("functionOutput").innerHTML =

    "Arrow Function executed successfully.";

};

document.getElementById("arrowBtn").addEventListener("click", arrowFunction);

// D. Anonymous Function

document.getElementById("anonymousBtn").addEventListener("click", function() {

document.getElementById("functionOutput").innerHTML =

    "Anonymous Function executed successfully.";

});

// E. IIFE

document.getElementById("iifeBtn").addEventListener("click", function() {

(function() {

    document.getElementById("functionOutput").innerHTML =

        "IIFE executed successfully.";

})();

});

// Function with Parameters

function addNumbers(a, b) {

return a + b;

}

console.log("Addition: " + addNumbers(10, 20));

// Function without Parameters

function welcomeMessage() {

console.log("Welcome to Campus Canteen");

}

welcomeMessage();

// Function with Return Value

function calculateBill(price, quantity) {

return price * quantity;

}

let bill = calculateBill(100, 3);

console.log("Calculated Bill: " + bill);

// Function without Return Value

function displayMessage() {

console.log("Order placed successfully.");

}

displayMessage();

// ==========================================
// MODULE 3: EVENTS
// ==========================================

// A. MOUSE EVENTS

const mouseArea = document.getElementById("mouseArea");

let mouseTestActive = false;

// Test Mouse Events Button

document.getElementById("testMouseBtn").addEventListener("click", function() {

mouseTestActive = true;

mouseArea.classList.add("active");

document.getElementById("eventOutput").innerHTML =

    "Mouse Event Test Started! Now interact with the box." +

    "<br>Click, double-click, move, press and release your mouse.";

});

function showMouseEvent(message) {

if (mouseTestActive) {

    document.getElementById("eventOutput").innerHTML = message;

}

}

mouseArea.addEventListener("click", function() {

showMouseEvent("Mouse Click Event: You clicked the box.");

});

mouseArea.addEventListener("dblclick", function() {

showMouseEvent("Double Click Event: You double-clicked the box.");

});

mouseArea.addEventListener("mouseover", function() {

showMouseEvent("Mouse Over Event: Pointer entered the box.");

});

mouseArea.addEventListener("mouseout", function() {

showMouseEvent("Mouse Out Event: Pointer left the box.");

});

mouseArea.addEventListener("mousedown", function() {

showMouseEvent("Mouse Down Event: Mouse button pressed.");

});

mouseArea.addEventListener("mouseup", function() {

showMouseEvent("Mouse Up Event: Mouse button released.");

});

mouseArea.addEventListener("mousemove", function() {

showMouseEvent("Mouse Move Event: Pointer is moving inside the box.");

});

// B. KEYBOARD EVENTS

const keyboardInput = document.getElementById("keyboardInput");

keyboardInput.addEventListener("keydown", function(event) {

document.getElementById("eventOutput").innerHTML =

    "Key Down Event: Key pressed = " + event.key;

});

keyboardInput.addEventListener("keyup", function(event) {

document.getElementById("eventOutput").innerHTML =

    "Key Up Event: Key released = " + event.key;

});

document.getElementById("testKeyboardBtn").addEventListener("click", function() {

keyboardInput.focus();

document.getElementById("eventOutput").innerHTML =

    "Keyboard Event Test Started. Type any key.";

});

// C. FORM EVENTS

const demoForm = document.getElementById("demoForm");

const studentName = document.getElementById("studentName");

studentName.addEventListener("focus", function() {

document.getElementById("eventOutput").innerHTML =

    "Focus Event: Input field received focus.";

});

studentName.addEventListener("blur", function() {

document.getElementById("eventOutput").innerHTML =

    "Blur Event: Input field lost focus.";

});

studentName.addEventListener("input", function() {

document.getElementById("eventOutput").innerHTML =

    "Input Event: You are typing " + studentName.value;

});

studentName.addEventListener("change", function() {

document.getElementById("eventOutput").innerHTML =

    "Change Event: Input value has changed.";

});

demoForm.addEventListener("submit", function(event) {

event.preventDefault();

document.getElementById("eventOutput").innerHTML =

    "Submit Event: Form submitted successfully.";

});

document.getElementById("testFormBtn").addEventListener("click", function() {

studentName.focus();

document.getElementById("eventOutput").innerHTML =

    "Form Event Test Started. Enter your name and submit.";

});

// D. SEARCH INPUT EVENTS

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", searchFood);

searchInput.addEventListener("keyup", searchFood);

function searchFood() {

let searchValue = searchInput.value.toLowerCase();

let foodCards = document.getElementsByClassName("food-card");


for (let i = 0; i < foodCards.length; i++) {

    let foodName = foodCards[i]
        .getElementsByTagName("h3")[0]
        .innerHTML.toLowerCase();


    if (foodName.includes(searchValue)) {

        foodCards[i].style.display = "block";

    } else {

        foodCards[i].style.display = "none";

    }

}

}

// E. WINDOW AND DOCUMENT EVENTS

document.addEventListener("DOMContentLoaded", function() {

console.log("DOM content has loaded.");

});

window.addEventListener("load", function() {

console.log("Complete webpage has loaded.");

});

window.addEventListener("resize", function() {

console.log("Browser window resized.");

});

window.addEventListener("scroll", function() {

console.log("Page scrolling event.");

let backToTop = document.getElementById("backToTop");


if (window.scrollY > 300) {

    backToTop.style.display = "block";

} else {

    backToTop.style.display = "none";

}

});

document.getElementById("backToTop").addEventListener("click", function() {

window.scrollTo({

    top: 0,

    behavior: "smooth"

});

});

// ==========================================
// MODULE 4: EVENT TRIGGERS AND EVENT HANDLING
// ==========================================

// A. INLINE EVENT HANDLING

function showInlineMessage() {

document.getElementById("triggerOutput").innerHTML =

    "Inline Event Handling executed.";

}

// B. DOM EVENT PROPERTY

document.getElementById("triggerBtn").onclick = function() {

document.getElementById("triggerOutput").innerHTML =

    "DOM Event Property executed.";

};

// C. addEventListener()

function listenerMessage() {

document.getElementById("triggerOutput").innerHTML =

    "Event Listener is working.";

}

document.getElementById("listenerBtn").addEventListener("click", listenerMessage);

// D. removeEventListener()

document.getElementById("removeListenerBtn").addEventListener("click", function() {

document.getElementById("listenerBtn").removeEventListener(
    "click",
    listenerMessage
);

document.getElementById("triggerOutput").innerHTML =

    "Event Listener has been removed.";

});

// E. PROGRAMMATIC click()

document.getElementById("autoAddBtn").addEventListener("click", function() {

let firstFoodButton = document.querySelector(".add-to-cart");

firstFoodButton.click();

document.getElementById("triggerOutput").innerHTML =

    "Programmatic click() executed. Veg Fried Rice added to cart.";

});

// F. dispatchEvent() AND CUSTOM EVENT

document.getElementById("customEventBtn").addEventListener("click", function() {

const customEvent = new CustomEvent("cartUpdated", {

    detail: {

        message: "Cart has been updated."

    }

});

document.dispatchEvent(customEvent);

});

document.addEventListener("cartUpdated", function(event) {

document.getElementById("triggerOutput").innerHTML =

    "Custom Event: " + event.detail.message;

});

// ==========================================
// MODULE 5: POPUP BOXES
// ==========================================

// A. ALERT BOX

document.getElementById("alertBtn").addEventListener("click", function() {

alert("Welcome to Campus Canteen!");

});

// B. CONFIRM BOX

document.getElementById("confirmBtn").addEventListener("click", function() {

let result = confirm("Do you want to continue?");


if (result) {

    document.getElementById("popupOutput").innerHTML =

        "You selected OK. Order confirmed.";

} else {

    document.getElementById("popupOutput").innerHTML =

        "You selected Cancel. Order cancelled.";

}

});

// C. PROMPT BOX

document.getElementById("promptBtn").addEventListener("click", function() {

let customerName = prompt("Enter your name:");


if (customerName != null && customerName.trim() != "") {

    document.getElementById("popupOutput").innerHTML =

        "Welcome, " + customerName + "!";

} else {

    document.getElementById("popupOutput").innerHTML =

        "No name entered.";

}

});

// ==========================================
// FOOD MENU AND SHOPPING CART
// ==========================================

// Fixed GST Rate

const GST_RATE = 0.05;

// Cart Object

let cart = {};

// Function Declaration: Calculate Subtotal

function calculateSubtotal(price, quantity) {

return price * quantity;

}

// Function Expression: Calculate GST

const calculateGST = function(amount) {

return amount * GST_RATE;

};

// Arrow Function: Calculate Discount

const calculateDiscount = (amount) => {

return amount * 0.10;

};

// IIFE: Initialize Application

(function() {

console.log("Campus Canteen Application Initialized.");

})();

// ==========================================
// ADD FOOD TO CART
// ==========================================

let foodButtons = document.getElementsByClassName("add-to-cart");

for (let i = 0; i < foodButtons.length; i++) {

foodButtons[i].addEventListener("click", function() {

    let name = this.getAttribute("data-name");

    let price = Number(this.getAttribute("data-price"));

    addToCart(name, price);

});

}

function addToCart(name, price) {

if (cart[name] == undefined) {

    cart[name] = {

        price: price,

        quantity: 1

    };

} else {

    cart[name].quantity = cart[name].quantity + 1;

}


updateCart();


// Dispatch custom cart update event

const cartEvent = new CustomEvent("cartUpdated", {

    detail: {

        item: name,

        message: "Cart updated successfully."

    }

});

document.dispatchEvent(cartEvent);

}

// ==========================================
// UPDATE SHOPPING CART
// ==========================================

function updateCart() {

let cartItems = document.getElementById("cartItems");

let cartCount = 0;

let subtotal = 0;

let cartContent = "";


for (let name in cart) {

    let price = cart[name].price;

    let quantity = cart[name].quantity;

    let itemTotal = calculateSubtotal(price, quantity);


    subtotal = subtotal + itemTotal;

    cartCount = cartCount + quantity;


    cartContent = cartContent +

        "<div class='cart-item'>" +

        "<div>" +

        "<strong>" + name + "</strong>" +

        "<br>Price: ₹" + price +

        "<br>Quantity: " + quantity +

        "<br>Subtotal: ₹" + itemTotal +

        "</div>" +

        "<div>" +

        "<button onclick=\"changeQuantity('" + name + "', 1)\">+</button>" +

        "<button onclick=\"changeQuantity('" + name + "', -1)\">-</button>" +

        "<input type='number' min='1' value='" + quantity +

        "' onchange=\"setQuantity('" + name + "', this.value)\">" +

        "<button onclick=\"removeItem('" + name + "')\">Remove</button>" +

        "</div>" +

        "</div>";

}


if (cartCount == 0) {

    cartItems.innerHTML = "Your cart is empty.";

} else {

    cartItems.innerHTML = cartContent;

}


let gstAmount = calculateGST(subtotal);

let discountAmount = 0;


if (subtotal >= 200) {

    discountAmount = calculateDiscount(subtotal);

}


let finalAmount = subtotal + gstAmount - discountAmount;


document.getElementById("cartCount").innerHTML = cartCount;

document.getElementById("subtotal").innerHTML = subtotal.toFixed(2);

document.getElementById("gst").innerHTML = gstAmount.toFixed(2);

document.getElementById("discount").innerHTML = discountAmount.toFixed(2);

document.getElementById("grandTotal").innerHTML = finalAmount.toFixed(2);

}

// ==========================================
// INCREASE AND DECREASE QUANTITY
// ==========================================

function changeQuantity(name, change) {

cart[name].quantity = cart[name].quantity + change;


if (cart[name].quantity <= 0) {

    delete cart[name];

}


updateCart();

}

// Change Event for Quantity Input

function setQuantity(name, newQuantity) {

newQuantity = Number(newQuantity);


if (newQuantity <= 0 || isNaN(newQuantity)) {

    delete cart[name];

} else {

    cart[name].quantity = newQuantity;

}


updateCart();

}

// ==========================================
// REMOVE ITEM
// ==========================================

function removeItem(name) {

delete cart[name];

updateCart();

}

// ==========================================
// CLEAR CART
// ==========================================

document.getElementById("clearCartBtn").addEventListener("click", function() {

cart = {};

updateCart();

});

// ==========================================
// FOOD CATEGORY FILTER
// ==========================================

let filterButtons = document.getElementsByClassName("filter-btn");

for (let i = 0; i < filterButtons.length; i++) {

filterButtons[i].addEventListener("click", function() {

    let category = this.getAttribute("data-category");

    let foodCards = document.getElementsByClassName("food-card");

    let searchValue = searchInput.value.toLowerCase();


    for (let j = 0; j < foodCards.length; j++) {

        let foodName = foodCards[j]
            .getElementsByTagName("h3")[0]
            .innerHTML.toLowerCase();

        let correctCategory =

            category == "all" ||

            foodCards[j].getAttribute("data-category") == category;


        let correctSearch = foodName.includes(searchValue);


        if (correctCategory && correctSearch) {

            foodCards[j].style.display = "block";

        } else {

            foodCards[j].style.display = "none";

        }

    }

});

}

// ==========================================
// PLACE ORDER
// ==========================================

document.getElementById("placeOrderBtn").addEventListener("click", function() {

let cartCount = document.getElementById("cartCount").innerHTML;


if (cartCount == 0) {

    alert("Your cart is empty. Please add food items.");

    return;

}


let result = confirm("Do you want to place this order?");


if (result) {

    let customerName = prompt("Enter your name:");


    if (customerName == null || customerName.trim() == "") {

        alert("Please enter your name.");

        return;

    }


    let total = document.getElementById("grandTotal").innerHTML;


    alert("Order placed successfully!");


    document.getElementById("orderStatus").innerHTML =

        "Order placed successfully!";


    document.getElementById("orderOutput").innerHTML =

        "Thank you, " + customerName +

        ". Your final bill is ₹" + total;


    // Custom Event after Order Placement

    const orderEvent = new CustomEvent("orderPlaced", {

        detail: {

            orderId: 101,

            status: "Success",

            customer: customerName,

            total: total

        }

    });


    document.dispatchEvent(orderEvent);


    cart = {};

    updateCart();

}

});

// Listen for Order Placed Custom Event

document.addEventListener("orderPlaced", function(event) {

console.log("Order ID: " + event.detail.orderId);

console.log("Order Status: " + event.detail.status);

console.log("Customer Name: " + event.detail.customer);

console.log("Final Amount: ₹" + event.detail.total);

});

// Listen for Cart Updated Event

document.addEventListener("cartUpdated", function(event) {

console.log(event.detail.message);

});

// Display Initial Cart

updateCart();