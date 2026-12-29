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

const functionExamples = {
    declaration: {
        title: "Function Declaration",
        definition: "A function declaration defines a function using the function keyword. It can be called by using its name.",
        code: `function calculateSubtotal() {
    return 80 + 60;
}

console.log(calculateSubtotal());`,
        execute: function () {
            function calculateSubtotal() {
                return 80 + 60;
            }
            return calculateSubtotal();
        }
    },

    expression: {
        title: "Function Expression",
        definition: "A function expression stores a function inside a variable. The function can be called using that variable.",
        code: `const calculateGST = function(amount) {
    return amount * 0.05;
};

console.log(calculateGST(200));`,
        execute: function () {
            const calculateGST = function (amount) {
                return amount * 0.05;
            };
            return calculateGST(200);
        }
    },

    arrow: {
        title: "Arrow Function",
        definition: "An arrow function is a shorter way of writing a function using the => symbol.",
        code: `const calculateDiscount = amount => amount * 0.10;

console.log(calculateDiscount(500));`,
        execute: function () {
            const calculateDiscount = amount => amount * 0.10;
            return calculateDiscount(500);
        }
    },

    anonymous: {
        title: "Anonymous Function",
        definition: "An anonymous function is a function without a name. It is often assigned to a variable or used as a callback.",
        code: `const displayMessage = function() {
    return "Welcome to Campus Canteen!";
};

console.log(displayMessage());`,
        execute: function () {
            const displayMessage = function () {
                return "Welcome to Campus Canteen!";
            };
            return displayMessage();
        }
    },

    iife: {
        title: "IIFE",
        definition: "IIFE stands for Immediately Invoked Function Expression. It executes immediately after it is created.",
        code: `const result = (function() {
    return "IIFE executed immediately!";
})();

console.log(result);`,
        execute: function () {
            return (function () {
                return "IIFE executed immediately!";
            })();
        }
    }
};


// Display the selected function concept
function showFunctionDemo(type) {
    const example = functionExamples[type];

    document.getElementById("functionDemo").innerHTML = `
        <div class="demo-box">
            <h3>${example.title}</h3>

            <p class="definition">
                ${example.definition}
            </p>

            <h4>Source Code:</h4>

            <pre><code>${example.code}</code></pre>

            <button class="primary-btn"
                onclick="executeFunctionDemo('${type}')">
                Execute
            </button>

            <div id="functionDemoOutput" class="output">
                Output will appear here.
            </div>
        </div>
    `;
}


// Execute the selected function
function executeFunctionDemo(type) {
    const result = functionExamples[type].execute();

    document.getElementById("functionDemoOutput").textContent =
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


// Search input event demonstration

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {

    const searchText = searchInput.value.toLowerCase();

    document.getElementById("searchOutput").textContent =
        searchText
            ? "Searching for: " + searchText
            : "Enter a food item to search.";

});


// MODULE 4: EVENT HANDLING & TRIGGERS

function showTriggerDemo(type) {

    const examples = {
        listener: {
            title: "addEventListener()",
            definition: "addEventListener() attaches an event handler to an HTML element. The function executes when the specified event occurs.",
            code: `button.addEventListener("click", function() {
    output.textContent = "Button clicked!";
});`
        },

        click: {
            title: "Programmatic click()",
            definition: "The click() method triggers a click event on an HTML element programmatically using JavaScript.",
            code: `button.addEventListener("click", function() {
    output.textContent = "Click event triggered!";
});

button.click();`
        },

        remove: {
            title: "removeEventListener()",
            definition: "removeEventListener() removes an event handler that was previously attached using addEventListener().",
            code: `button.removeEventListener("click", handleClick);`
        },

        custom: {
            title: "CustomEvent()",
            definition: "CustomEvent() creates a custom event. It can carry additional information using the detail property.",
            code: `const event = new CustomEvent("canteenEvent", {
    detail: {
        message: "Welcome to Campus Canteen!"
    }
});

document.dispatchEvent(event);`
        }
    };

    const example = examples[type];

    document.getElementById("triggerDemo").innerHTML = `
        <div class="demo-box">
            <h3>${example.title}</h3>

            <p class="definition">
                ${example.definition}
            </p>

            <h4>Source Code:</h4>

            <pre><code>${example.code}</code></pre>

            <button class="primary-btn"
                onclick="executeTriggerDemo('${type}')">
                Execute
            </button>

            <div id="triggerDemoOutput" class="output">
                Output will appear here.
            </div>
        </div>
    `;
}


// Execute the selected event demonstration
function executeTriggerDemo(type) {

    const output = document.getElementById("triggerDemoOutput");

    if (type === "listener") {

        output.innerHTML = `
            <p>Click the button below to test the event listener:</p>
            <button id="listenerTestButton" class="outline-btn">
                Test Click Event
            </button>
            <p id="listenerResult"></p>
        `;

        const button = document.getElementById("listenerTestButton");

        button.addEventListener("click", function () {
            document.getElementById("listenerResult").textContent =
                "addEventListener(): Button click event successfully triggered!";
        });
    }


    else if (type === "click") {

        output.innerHTML = `
            <button id="programmaticButton" class="outline-btn">
                Target Button
            </button>
            <p id="programmaticResult"></p>
        `;

        const button = document.getElementById("programmaticButton");

        button.addEventListener("click", function () {
            document.getElementById("programmaticResult").textContent =
                "The click event was triggered successfully!";
        });

        // JavaScript triggers the click automatically
        button.click();

        document.getElementById("programmaticResult").textContent +=
            " (Triggered using JavaScript click() method.)";
    }


    else if (type === "remove") {

        output.innerHTML = `
            <button id="removeTestButton" class="outline-btn">
                Test Click Event
            </button>

            <button id="removeActionButton" class="primary-btn">
                Remove Event Listener
            </button>

            <p id="removeResult"></p>
        `;

        const button = document.getElementById("removeTestButton");
        const removeButton = document.getElementById("removeActionButton");
        const result = document.getElementById("removeResult");

        function handleClick() {
            result.textContent = "Click event is working!";
        }

        button.addEventListener("click", handleClick);

        removeButton.addEventListener("click", function () {
            button.removeEventListener("click", handleClick);
            result.textContent =
                "removeEventListener(): Event listener successfully removed. Further clicks will not trigger it.";
        });
    }


    else if (type === "custom") {

        output.innerHTML = `
            <p id="customEventResult"></p>
        `;

        const customEvent = new CustomEvent("canteenEvent", {
            detail: {
                message: "Welcome to Campus Canteen!"
            }
        });

        function handleCustomEvent(event) {
            document.getElementById("customEventResult").textContent =
                "Custom Event Received: " + event.detail.message;
        }

        document.addEventListener("canteenEvent", handleCustomEvent, {
            once: true
        });

        document.dispatchEvent(customEvent);
    }
}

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


// Food categories

const categories = [

    "All",
    "Burgers",
    "Snacks",
    "Meals",
    "Beverages",
    "Desserts",
    "Breakfast"

];


// Food items

const foodItems = [

    { id: 1, name: "Veg Fried Rice", price: 80, category: "Meals" },

    { id: 2, name: "Chicken Biryani", price: 150, category: "Meals" },

    { id: 3, name: "Masala Dosa", price: 60, category: "Breakfast" },

    { id: 4, name: "Sandwich", price: 50, category: "Snacks" },

    { id: 5, name: "Fresh Juice", price: 40, category: "Beverages" },

    { id: 6, name: "Veg Burger", price: 90, category: "Burgers" },

    { id: 7, name: "Chicken Burger", price: 120, category: "Burgers" },

    { id: 8, name: "French Fries", price: 60, category: "Snacks" },

    { id: 9, name: "Samosa", price: 20, category: "Snacks" },

    { id: 10, name: "Chocolate Cake", price: 70, category: "Desserts" },

    { id: 11, name: "Cold Coffee", price: 60, category: "Beverages" },

    { id: 12, name: "Idli", price: 40, category: "Breakfast" }

];


// Cart contents

let cart = [];


// Selected category and search text

let selectedCategory = "All";

let searchText = "";


// Display categories

function displayCategories() {

    const categoryContainer =
        document.getElementById("categoryButtons");

    categoryContainer.innerHTML = "";

    categories.forEach(function (category) {

        const button = document.createElement("button");

        button.textContent = category;

        button.className = "category-btn";

        if (category === selectedCategory) {

            button.classList.add("active");

        }

        button.addEventListener("click", function () {

            selectedCategory = category;

            displayCategories();

            displayFoodItems();

        });

        categoryContainer.appendChild(button);

    });

}


// Display food items

function displayFoodItems() {

    const foodList = document.getElementById("foodList");

    const filteredFoods = foodItems.filter(function (food) {

        const matchesCategory =
            selectedCategory === "All" ||
            food.category === selectedCategory;

        const matchesSearch =
            food.name.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;

    });

    foodList.innerHTML = "";

    if (filteredFoods.length === 0) {

        foodList.innerHTML = "<p>No food items found.</p>";

    } else {

        filteredFoods.forEach(function (food) {

            foodList.innerHTML += `

                <div class="food-card">

                    <h3>${food.name}</h3>

                    <p>${food.category}</p>

                    <p class="price">₹${food.price}</p>

                    <button class="primary-btn"
                        onclick="addToCart(${food.id})">
                        Add to Cart
                    </button>

                </div>

            `;

        });

    }
    //To update food item count

    document.getElementById("menuMessage").textContent =
        filteredFoods.length + " food item(s) found.";
    // Apply Vanilla Tilt.js to food cards
    if(typeof VanillaTilt!=="undefined"){
        VanillaTilt.init(
            document.querySelectorAll(".food-card"),{
                max:12,
                speed:400,
                glare:true,
                "Max-glare":0.2
            }
        );
    }

}


// Food search event

document.getElementById("foodSearch")
    .addEventListener("input", function (event) {

        searchText = event.target.value.toLowerCase().trim();

        displayFoodItems();

    });


// Add to cart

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


    const subtotal = calculateSubtotal();

    const total = subtotal
        + calculateGST(subtotal)
        - calculateDiscount(subtotal);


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


/* ==================================
   BACK TO TOP FUNCTIONALITY
================================== */

const backToTopButton = document.getElementById("backToTop");


// Show button after scrolling down

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        backToTopButton.style.display = "block";

    } else {

        backToTopButton.style.display = "none";

    }

});


// Scroll to the top when clicked

backToTopButton.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});
(function intializeCanteen(){
    displayCategories();
    displayFoodItems();
    displayCart();
    document.getElementById("year").textContent=new Date().getFullYear();
    console.log("Campus Canteen intialized successfully");
})();
//-TypeWrite Animation
const typewriter=new Typewriter('#typewriter',{
    loop:true,
    delay:75,
    deletespeed:40,
    cursor:'|'
});
typewriter
.typeString('Welcome to RGUKT Canteen')
.pauseFor(1500)
.deleteAll()
.typeString('order your favourite Food!')
.pauseFor(1500)
.deleteAll()
.typeString('Fresh Food ,Happy Campus!')
.pauseFor(1500)
.deleteAll()
.start();

particlesJS("particles-js",{
    "particles":{
        "number":{
            "value":60,
            "density":{
                "enable":true,
                "value_area":800
            }
        },
        "color":{
            "value":"#8BAF72"
        },
        "shape":{
            "type":"circle"
        },
        "opacity":{
            "value":0.6
        },
        "size":{
            "value":4,
            "random":true
        },
        "line-linked":{
            "enable":true,
            "distance":150,
            "color":"#8BAF72",
            "opacity":0.4,
            "width":1
        },
        "move":{
            "enable":true,
            "speed":2,
            "direction":"none",
            "random":false,
            "straight":false,
            "out_mode":"out"
        }
    },
    "interactivity":{
        "detection":"canvas",
        "events":{
            "onhover":{
                "enable":true,
                "mode":"grab"
            },
            "onclick":{
                "enable":true,
                "mode":"push"
            },
            "resize":true
        },
        "modes":{
            "grab":{
                "distance":140,
                "line_linked":{
                    "opacity":1
                }
            },
            "push":{
                "particles_nb":4
            }
        }
    },
    "retina_detect":true
});