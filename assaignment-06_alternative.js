
// FIX 2: Rewrote the entire handleAddToCart function for correct logic.
const handleAddToCart = (treeName, price) => {
    console.log(`Adding: ${treeName} for ${price}`);

    // Get the container for cart items
    const cartContainer = document.getElementById("cart-items-list");

    // Create a NEW div for JUST this item.
    const newCartItem = document.createElement("div");
    newCartItem.classList.add("flex", "justify-between", "items-center", "mb-2"); // Add some classes for styling

    // FIX 3: Create simple, clean HTML for the cart item. No duplicate IDs.
    newCartItem.innerHTML = `
        <p class="text-gray-600">${treeName}</p>
        <div class="text-green-700 font-semibold">$${price.toFixed(2)}</div>
    `;

    // Add the new item to the cart list
    cartContainer.append(newCartItem);

    // FIX 4: Update the total price correctly.
    updateTotalPrice(price);
};

const updateTotalPrice = (priceToAdd) => {
    const totalPriceElement = document.getElementById('cart-total-price');

    // Get the current total, convert to a number
    const currentTotal = parseFloat(totalPriceElement.innerText);

    // Calculate the new total
    const newTotal = currentTotal + priceToAdd;

    // Update the HTML, formatted to 2 decimal places
    totalPriceElement.innerText = newTotal.toFixed(2);
}

// Initial call to load categories
treesTyped();
const titles=document.querySelectorAll(".cart-title");
for(let title of titles){
    title.innerText="this is change text,dont worry,just enjoy";
    title.innerHTML="<h2>this product is available";
    title.style.border="";
}
const images=document.getElementsByTagName("img");
for (let images of img){
    img.src="src";
    img.addEventListener("click",function(){
        img.src="";
    })
}
// Event Delegation -making function for a specific work is called and the action of function is Event Delegation.
// traverse 
// we can add an id where i/user will click to buy.
// and would to be add where i want to fetch data for manipulation
document.getElementById("cart-btn-1").addEventListener("click",function(){
const price=getElement("cart-price-1").innerText
const totalPrice=getElement("total-price").innerText;
currentTotal=price+totalPrice;
getElement("total-price").innerText=currentTotal;
// then i have to create a div for adding images ,name and another information that i need to update;

})
function getElement(id){
    const element=document.getElementById(id);
    return element;
}
// i have to caught the buttons where user will click and manipulate the cart-update activities
const cartBtns=document.getElementsByClassName("cart-button");
//  i would to conduct a loop for segregate all button list use any of these.
for (let carButton of cartBtns){
    carButton.addEventListener("click",function(){
        const productImage=carButton.parentNode.children(0).children(1).src;
        // by the same way 
        const productPrice=carButton.parentNode.children(1).children(2).innertext
    })
}
