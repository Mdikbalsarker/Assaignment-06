const urlLoadTrees = "https://openapi.programming-hero.com/api/categories";

// --- START: Added for Cart Functionality ---
// Global array to store the items in the cart
let cart = [];
// --- END: Added for Cart Functionality ---

const treesTyped = () => {
    fetch(urlLoadTrees)
        .then((response) => response.json())
        .then((allCategory) => treesLoading(allCategory.categories));
};

const treesLoading = (categoriesList) => {
    const treesList = document.getElementById("trees-List");
    treesList.innerHTML = " ";
    for (const category of categoriesList) {
        const treesCategoryAdd = document.createElement("div");
        treesCategoryAdd.innerHTML = ` <ul class="p-2">
            <button id="category-${category.id}" onclick="allTrees('${category.id}')" class=" text-left trees-left btn  bg-white w-full border-none">${category.category_name}</button>
           </ul>`;
        treesList.append(treesCategoryAdd);
    }
};

const allTrees = (id) => {
    // If no ID is provided (for "All Trees" button), fetch a default or all categories.
    // For this example, let's default to the first category if id is null or undefined.
    const categoryId = id || '01'; 
    const allTreesOfEachUrl = `https://openapi.programming-hero.com/api/category/${categoryId}`;
    fetch(allTreesOfEachUrl)
        .then((response) => response.json())
        .then((treesListOfEachCategory) => treeByCategory(treesListOfEachCategory.plants));
};

const treeByCategory = (allTrees) => {
    const allTreesList = document.getElementById("trees-List-all");
    allTreesList.innerHTML = " ";
    for (const tree of allTrees) {
        const treesByCategory1 = document.createElement("div");
        
        // FIX: Corrected the onclick function call.
        // We pass the tree's name and price directly to avoid searching the DOM.
        // The .replace(/'/g, "\\'") handles names with apostrophes.
        treesByCategory1.innerHTML = `<div class=" h-[370px] bg-green-100 border-2 rounded-2xl flex flex-col ">
           <img class="h-[150px] w-full object-cover bg-gray-200 rounded-t-2xl" src="${tree.image}" alt="${tree.name}">
           <div class="p-4 flex flex-col flex-grow">
                <h2 class="font-bold text-xl mb-1">${tree.name}</h2>
                <p class="text-sm text-gray-600 flex-grow mb-3">${tree.description.slice(0, 80)}...</p>
                <div class="justify-between flex flex-row items-center py-2 ">
                    <button class="btn btn-sm bg-white border-gray-300 rounded-full text-xs">${tree.category}</button>
                    <div class="flex items-center text-center justify-center gap-1 font-bold text-lg">
                        <img src="./assets/taka-symbol.png" class="w-[12px] h-[12px]">
                        <span>${tree.price}</span>
                    </div>
                </div>
                <button onclick="handleAddToCart('${tree.name.replace(/'/g, "\\'")}', ${tree.price} , ${tree.image})" class="btn btn-primary w-full rounded-lg mt-auto">Add to Cart</button>
            </div>
        </div>`;
        allTreesList.append(treesByCategory1);
    }
};

// --- START: New Functions for Cart ---

/**
 * Adds an item to the cart array and updates the UI.
 * @param {string} treeName - The name of the tree to add.
 * @param {number} treePrice - The price of the tree.
 * @param {image} treeImage
 */
const handleAddToCart = (treeName, treePrice, treeImage) => {
    // 1. Create an object for the new item
    const newItem = {
        name: treeName,
        price: treePrice,
        image: treeImage
    };

    // 2. Add the new item to our global 'cart' array
    cart.push(newItem);
    console.log(cart); // You can check the cart state in the console

    // 3. Update the cart UI on the page
    updateCartUI();
};

/**
 * Updates the cart section in the HTML based on the 'cart' array.
 */
const updateCartUI = () => {
    const cartItemsList = document.getElementById('cart-items-list');
    const cartTotalPriceElement = document.getElementById('cart-total-price');

    // Clear the current cart display
    cartItemsList.innerHTML = '';

    // If the cart is empty, show the placeholder text
    if (cart.length === 0) {
        cartItemsList.innerHTML = '<p class="text-gray-600">Your cart is empty.</p>';
        cartTotalPriceElement.innerText = '0.00';
        return; // Exit the function
    }

    let totalPrice = 0;

    // Loop through each item in the cart array
    cart.forEach(item => {
        // Create a new div for the cart item
        const cartItemDiv = document.createElement('div');
        cartItemDiv.className = 'flex justify-between items-center text-md'; // Tailwind classes for styling

        // Add the item name and price. Using ৳ for consistency with product cards.
        cartItemDiv.innerHTML = `
            <p>${item.name}</p>
            <p>৳${item.price}</p> 
        `;

        cartItemsList.appendChild(cartItemDiv);

        // Add the item's price to the total
        totalPrice += item.price;
    });

    // Update the total price display with 2 decimal places
    cartTotalPriceElement.innerText = totalPrice.toFixed(2);
     // Also update the currency symbol in the total section for consistency
    cartTotalPriceElement.parentElement.innerHTML = `৳ <span id="cart-total-price">${totalPrice.toFixed(2)}</span>`;

};


// --- END: New Functions for Cart ---

// Initial load of categories and a default set of trees
treesTyped();
allTrees('01'); // Load "Fruit Tree" by default when the page loads
-------------------add to cart------------------
// const allTreesList = document.getElementById('trees-List-all'); 
// console.log(allTreesList);
// allTreesList.addEventListener("click", function(event) {
//     if (event.target.classList.contains('cart-button')) {

//         // Get the ID from the data attribute we set earlier
//         const treeId = event.target.dataset.treeId;

//         console.log(`Button for tree with ID: ${treeId} was clicked!`);
// }
// });
// const allTreesL=document.getElementById("trees-List-all");
// allTreesL.addEventListener("click",function(a){
//     if(a.target.classList.contains("cart-button")){
//         const treeName=a.target.dataset.treeName;
//         console.log(` cart-button btn btn-primary ${treeName} was clicked`);
//         const cartDivForAdd=document.getElementById("cart-items-list");
//     }
// });
// // ==========================================================
// //                 ADD TO CART LOGIC
// // ==========================================================

// // A variable to keep track of the total price, outside the event listener
// let cartTotalPrice = 0;

// const allTreesContainer = document.getElementById("trees-List-all");
// const cartContainer = document.getElementById("cart-items-list");
// const totalPriceEl = document.getElementById("cart-total-price");
// const emptyCartMsg = document.getElementById("empty-cart-msg");

// allTreesContainer.addEventListener("click", function(event) {
//     // 1. Check if an "Add to Cart" button was clicked
//     if (event.target.classList.contains("cart-button")) {

//         // --- GET DATA FROM THE BUTTON ---
//         const treeName = event.target.dataset.treeName;
//         const treePriceString = event.target.dataset.treePrice;
        
//         // Convert price from a string to a number for calculations
//         const treePrice = parseFloat(treePriceString);

//         console.log(`Adding "${treeName}" to cart for $${treePrice}`);

//         // --- UPDATE THE CART DISPLAY ---

//         // 2. If the "empty" message is still there, remove it.
//         if (emptyCartMsg) {
//             emptyCartMsg.remove();
//         }

//         // 3. Create a new div for the cart item
//         const cartItemDiv = document.createElement("div");
//         cartItemDiv.classList.add("flex", "justify-between", "items-center", "p-1", "bg-white", "rounded-md");
        
//         // 4. Set the inner HTML for the new cart item
//         cartItemDiv.innerHTML = `
//             <span>${treeName}</span>
//             <span class="font-semibold text-green-700">$${treePrice.toFixed(2)}</span>
//         `;

//         // 5. Add the new item to the cart display
//         cartContainer.append(cartItemDiv);

//         // --- UPDATE THE TOTAL PRICE ---
        
//         // 6. Add the item's price to the running total
//         cartTotalPrice += treePrice;
        
//         // 7. Update the total price display in the HTML, formatted to 2 decimal places
//         totalPriceEl.innerText = cartTotalPrice.toFixed(2);
//     }
// });
document.getElementById(`trees-${tree.id}`).addEventListener("click",function(){
    
})
const titles=document.getElementById(".card-title");
console.log(titles);
// there are many titles ,so i have to loop throw for change anything
for(let title of titles){
title.innerHTML="";
title.style.backgroundColor="green";
title.classList.add(".hidden");
title.classList.remove(".cart-title")

}
// attribute manipulate
const images=document.getElementsByTagName("img");
console.log(images);
for(let img of images){
    img.src="images link"
    // another option img source will be change when event happen
    img.addEventListener("mouseenter",function(){
        img.src=""
    });
}

// dom visualization to caught perfect and and doing action
// Event Delegation when user click on a card we will do an same action
// ------------------action list--------------
// 1.first we add an id for the each button 





// id="card-title-1" id="card-price-1" id="card-image-1" id="card-btn-1"
document.getElementById("card-btn-1").addEventListener("click",function(){
const title=getElement("card-title-1").innerText;
console.log(title);
const price=getElement("card-price-1").innerText;
console.log(price);
//  caught the total price 
const totalPrice=getElement("total-price").innerText;
// calculate the price 
currentTotal=Number(price)+Number(totalPrice);
// update the price
getElement("total-price").innerText=currentTotal;
// wherever and what ever i want to change the inner text would be code in the function of event Listener.
// that means i want to update the display of product cart of user ,i have to catch the cart then create dynamic style.
const cartContainer=getElement("cart-container");
const newCart=document.createElement("div");
newCart.innerHTML=`<div></div>`;
cartContainer.append(newCart);
})

function getElement(id){
    const element=document.getElementById(id);
    return element;
}