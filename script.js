/* ==================================
   MODULE 1: VARIABLES AND SCOPE
================================== */

const canteenName = "Campus Canteen";


// Variable demonstrations

const variableExamples = {

    var: {
        title: "var",
        definition: "var is a function-scoped variable. It can be redeclared and reassigned.",
        code: `var quantity = 2;
quantity = 5;
var quantity = 10;
console.log(quantity);`,
        execute: function () {
            var quantity = 2;
            quantity = 5;
            var quantity = 10;
            return quantity;
        }
    },

    let: {
        title: "let",
        definition: "let is block-scoped. It can be reassigned but cannot be redeclared in the same scope.",
        code: `let quantity = 2;
quantity = 5;
console.log(quantity);`,
        execute: function () {
            let quantity = 2;
            quantity = 5;
            return quantity;
        }
    },

    const: {
        title: "const",
        definition: "const is block-scoped. Its variable binding cannot be reassigned after initialization.",
        code: `const foodPrice = 80;
console.log(foodPrice);`,
        execute: function () {
            const foodPrice = 80;
            return foodPrice;
        }
    }

};


function showDemo(type) {

    const demo = variableExamples[type];

    const container = document.getElementById("variableDemo");

    container.innerHTML = `
        <h3>${demo.title}</h3>

        <p class="definition">${demo.definition}</p>

        <pre><code>${demo.code}</code></pre>

        <button class="primary-btn"
            onclick="executeVariable('${type}')">
            Execute
        </button>

        <div id="variableOutput" class="output">
            Click Execute to see the output.
        </div>
    `;
}


function executeVariable(type) {

    const result = variableExamples[type].execute();

    document.getElementById("variableOutput").textContent =
        "Output: " + result;

}


// Scope demonstrations

const scopeExamples = {

    global: {
        title: "Global Scope",
        definition: "A global variable is declared outside all functions and blocks. It can be accessed throughout its accessible script scope.",
        code: `let canteen = "Campus Canteen";

function displayCanteen() {
    return canteen;
}

console.log(displayCanteen());`,
        execute: function () {
            let canteen = "Campus Canteen";

            function displayCanteen() {
                return canteen;
            }

            return displayCanteen();
        }
    },

    function: {
        title: "Function Scope",
        definition: "A variable declared inside a function is accessible within that function.",
        code: `function showPrice() {
    let price = 80;
    return price;
}

console.log(showPrice());`,
        execute: function () {
            function showPrice() {
                let price = 80;
                return price;
            }

            return showPrice();
        }
    },

    block: {
        title: "Block Scope",
        definition: "Variables declared using let or const inside a block are accessible only within that block.",
        code: `{
    let item = "Veg Fried Rice";
    console.log(item);
}`,
        execute: function () {
            let result;

            {
                let item = "Veg Fried Rice";
                result = item;
            }

            return result;
        }
    },

    lexical: {
        title: "Lexical Scope",
        definition: "An inner function can access variables declared in its outer function.",
        code: `function outerFunction() {
    let food = "Masala Dosa";

    function innerFunction() {
        return food;
    }

    return innerFunction();
}

console.log(outerFunction());`,
        execute: function () {
            function outerFunction() {
                let food = "Masala Dosa";

                function innerFunction() {
                    return food;
                }

                return innerFunction();
            }

            return outerFunction();
        }
    }

};


function showScope(type) {

    const demo = scopeExamples[type];

    const container = document.getElementById("scopeDemo");

    container.innerHTML = `
        <h3>${demo.title}</h3>

        <p class="definition">${demo.definition}</p>

        <pre><code>${demo.code}</code></pre>

        <button class="primary-btn"
            onclick="executeScope('${type}')">
            Execute
        </button>

        <div id="scopeOutput" class="output">
            Click Execute to see the output.
        </div>
    `;
}


function executeScope(type) {

    const result = scopeExamples[type].execute();

    document.getElementById("scopeOutput").textContent =
        "Output: " + result;

}


/* ==================================
   MODULE 2: FUNCTIONS
================================== */

function runFunctionDemo(type) {

    let result = "";

    switch (type) {

        case "declaration":

            function calculateSubtotal() {
                return 80 + 60;
            }

            result = calculateSubtotal();

            break;


        case "expression":

            const calculateGST = function (amount) {
                return amount * 0.05;
            };

            result = calculateGST(200);

            break;


        case "arrow":

            const calculateDiscount = amount => amount * 0.10;

            result = calculateDiscount(500);

            break;


        case "anonymous":

            const displayMessage = function () {
                return "Welcome to Campus Canteen!";
            };

            result = displayMessage();

            break;


        case "iife":

            result = (function () {
                return "IIFE executed immediately!";
            })();

            break;

    }

    document.getElementById("functionOutput").textContent =
        "Function Output: " + result;

}


/* ==================================
   MODULE 3: EVENTS
================================== */

// Mouse events

const mouseButton = document.getElementById("mouseTest");

const mouseOutput = document.getElementById("mouseOutput");

mouseButton.addEventListener("click", function () {
    mouseOutput.textContent = "Click event detected!";
});

mouseButton.addEventListener("dblclick", function () {
    mouseOutput.textContent = "Double-click event detected!";
});

mouseButton.addEventListener("mouseover", function () {
    mouseOutput.textContent = "Mouseover event detected!";
});

mouseButton.addEventListener("mouseout", function () {
    mouseOutput.textContent = "Mouseout event detected!";
});

mouseButton.addEventListener("mousedown", function () {
    mouseOutput.textContent = "Mousedown event detected!";
});

mouseButton.addEventListener("mouseup", function () {
    mouseOutput.textContent = "Mouseup event detected!";
});

mouseButton.addEventListener("mousemove", function () {
    mouseOutput.textContent = "Mousemove event detected!";
});


// Keyboard events

const keyboardInput = document.getElementById("keyboardInput");

keyboardInput.addEventListener("keydown", function (event) {

    document.getElementById("keyboardOutput").textContent =
        "Key pressed: " + event.key;

});

keyboardInput.addEventListener("keyup", function (event) {

    document.getElementById("keyboardOutput").textContent +=
        " | Key released: " + event.key;

});


// Form events

const demoForm = document.getElementById("demoForm");

const demoName = document.getElementById("demoName");

const formOutput = document.getElementById("formOutput");

demoName.addEventListener("focus", function () {
    formOutput.textContent = "Name field focused.";
});

demoName.addEventListener("blur", function () {
    formOutput.textContent = "Name field lost focus.";
});

demoName.addEventListener("input", function () {
    formOutput.textContent = "Input event: " + demoName.value;
});

demoForm.addEventListener("change", function () {
    formOutput.textContent = "Change event detected.";
});

demoForm.addEventListener("submit", function (event) {

    event.preventDefault();

    formOutput.textContent =
        "Form submitted successfully. Welcome, " + demoName.value + "!";

});


// Search input event

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {

    const searchText = searchInput.value.toLowerCase();

    document.getElementById("searchOutput").textContent =
        searchText
            ? "Searching for: " + searchText
            : "Enter a food item to search.";

});


/* ==================================
   MODULE 4: EVENT HANDLING AND TRIGGERS
================================== */

const listenerButton = document.getElementById("listenerButton");

const triggerOutput = document.getElementById("triggerOutput");

function listenerFunction() {

    triggerOutput.textContent =
        "addEventListener(): The button click event was successfully triggered.";

}

listenerButton.addEventListener("click", listenerFunction);


// Programmatic click

document.getElementById("autoClickButton").addEventListener("click", function () {

    listenerButton.click();

});


// Remove event listener

document.getElementById("removeListenerButton").addEventListener("click", function () {

    listenerButton.removeEventListener("click", listenerFunction);

    triggerOutput.textContent =
        "removeEventListener(): The click event listener has been removed.";

});


// Custom event

document.addEventListener("canteenOrderEvent", function (event) {

    triggerOutput.textContent =
        "Custom Event received: " + event.detail.message;

});

document.getElementById("customEventButton").addEventListener("click", function () {

    const customEvent = new CustomEvent("canteenOrderEvent", {

        detail: {
            message: "Welcome to Campus Canteen!"
        }

    });

    document.dispatchEvent(customEvent);

});


/* ==================================
   MODULE 5: POPUP BOXES
================================== */

function showAlert() {

    alert("Welcome to Campus Canteen!");

    document.getElementById("popupOutput").textContent =
        "Alert box was displayed successfully.";

}


function showConfirm() {

    const answer = confirm("Do you want to continue?");

    document.getElementById("popupOutput").textContent =
        answer
            ? "You clicked OK. The returned value is true."
            : "You clicked Cancel. The returned value is false.";

}


function showPrompt() {

    const name = prompt("Please enter your name:");

    document.getElementById("popupOutput").textContent =
        name === null
            ? "You cancelled the prompt."
            : name.trim()
                ? "Welcome, " + name + "!"
                : "You did not enter a name.";

}


/* ==================================
   MINI PROJECT: FOOD MENU AND CART
================================== */

const foodItems = [

    {
        id: 1,
        name: "Veg Fried Rice",
        price: 80
    },

    {
        id: 2,
        name: "Chicken Biryani",
        price: 150
    },

    {
        id: 3,
        name: "Masala Dosa",
        price: 60
    },

    {
        id: 4,
        name: "Sandwich",
        price: 50
    },

    {
        id: 5,
        name: "Fresh Juice",
        price: 40
    }

];


// let is used because cart contents change.

let cart = [];


// Display food items

function displayFoodItems() {

    const foodList = document.getElementById("foodList");

    foodList.innerHTML = "";

    foodItems.forEach(function (food) {

        foodList.innerHTML += `

            <div class="food-card">

                <h3>${food.name}</h3>

                <p>Fresh and delicious food.</p>

                <p class="price">₹${food.price}</p>

                <button class="primary-btn"
                    onclick="addToCart(${food.id})">
                    Add to Cart
                </button>

            </div>

        `;

    });

}


// Add food to cart

function addToCart(id) {

    const food = foodItems.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...food,
            quantity: 1
        });

    }

    displayCart();

}


// Increase quantity

function increaseQuantity(id) {

    const item = cart.find(food => food.id === id);

    if (item) {
        item.quantity++;
    }

    displayCart();

}


// Decrease quantity

function decreaseQuantity(id) {

    const item = cart.find(food => food.id === id);

    if (item) {

        item.quantity--;

        if (item.quantity <= 0) {

            removeItem(id);

            return;

        }

    }

    displayCart();

}


// Remove item

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    displayCart();

}


// Calculate subtotal

function calculateSubtotal() {

    return cart.reduce(function (total, item) {

        return total + item.price * item.quantity;

    }, 0);

}


// Function expression for GST

const calculateGST = function (subtotal) {

    return subtotal * 0.05;

};


// Arrow function for discount

const calculateDiscount = subtotal => {

    return subtotal >= 500 ? subtotal * 0.10 : 0;

};


// Display cart

function displayCart() {

    const cartItems = document.getElementById("cartItems");

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

    } else {

        cartItems.innerHTML = "";

        cart.forEach(function (item) {

            const cartItem = document.createElement("div");

            cartItem.className = "cart-item";

            cartItem.innerHTML = `

                <div>
                    <h4>${item.name}</h4>
                    <p>₹${item.price} × ${item.quantity}</p>
                    <p>Subtotal: ₹${item.price * item.quantity}</p>
                </div>

                <div class="quantity-controls">

                    <button onclick="decreaseQuantity(${item.id})">−</button>

                    <span>${item.quantity}</span>

                    <button onclick="increaseQuantity(${item.id})">+</button>

                </div>

                <button class="remove-btn"
                    onclick="removeItem(${item.id})">
                    Remove
                </button>

            `;

            cartItems.appendChild(cartItem);

        });

    }


    // Bill calculations

    const subtotal = calculateSubtotal();

    const gst = calculateGST(subtotal);

    const discount = calculateDiscount(subtotal);

    const total = subtotal + gst - discount;


    document.getElementById("subtotal").textContent =
        "₹" + subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        "₹" + gst.toFixed(2);

    document.getElementById("discount").textContent =
        "₹" + discount.toFixed(2);

    document.getElementById("total").textContent =
        "₹" + total.toFixed(2);

}


// Place order

function placeOrder() {

    if (cart.length === 0) {

        alert("Please add food items to your cart first.");

        return;

    }

    const confirmation = confirm("Are you sure you want to place your order?");

    if (!confirmation) {

        document.getElementById("orderOutput").textContent =
            "Your order was not placed.";

        return;

    }


    const customerName = prompt("Please enter your name:");

    if (customerName === null || customerName.trim() === "") {

        document.getElementById("orderOutput").textContent =
            "Order cancelled. A valid customer name is required.";

        return;

    }


    const total = calculateSubtotal()
        + calculateGST(calculateSubtotal())
        - calculateDiscount(calculateSubtotal());


    const orderDetails = cart.map(function (item) {

        return `${item.name} × ${item.quantity}`;

    }).join(", ");


    document.getElementById("orderOutput").innerHTML = `

        <h3>Order Successful!</h3>

        <p>Customer Name: ${customerName.trim()}</p>

        <p>Ordered Items: ${orderDetails}</p>

        <p>Final Amount: ₹${total.toFixed(2)}</p>

        <p>Thank you for ordering from Campus Canteen!</p>

    `;


    alert("Thank you, " + customerName.trim() + "! Your order was placed successfully.");

    cart = [];

    displayCart();

}


// Clear cart

function clearCart() {

    if (cart.length === 0) {

        alert("Your cart is already empty.");

        return;

    }

    const answer = confirm("Do you want to clear your cart?");

    if (answer) {

        cart = [];

        displayCart();

        document.getElementById("orderOutput").textContent =
            "Your cart has been cleared.";

    }

}


// Attach button events

document.getElementById("placeOrderButton")
    .addEventListener("click", placeOrder);

document.getElementById("clearCartButton")
    .addEventListener("click", clearCart);


// Initialize the application using IIFE

(function initializeCanteen() {

    displayFoodItems();

    displayCart();

    document.getElementById("year").textContent =
        new Date().getFullYear();

    console.log("Campus Canteen initialized successfully!");

})();

/*BACK TO TOP FUNCTIONALITY */
const backToTopButton =document.getElementById("backToTop");
window.addEventListener("scroll",function(){
    if(window.scrollY>300){
        backToTopButton.style.display="block";
    }
    else{
        backToTopButton.style.display="none";
    }
});
//Scroll to the top when clicked
backToTopButton.addEventListener("click",function(){
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
});