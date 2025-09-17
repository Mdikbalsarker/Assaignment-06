const urlLoadTrees="https://openapi.programming-hero.com/api/categories"
const treesTyped=()=>{
fetch(urlLoadTrees)
.then((response)=> response.json())
.then((allCategory)=> treesLoading(allCategory.categories))
}
const treesLoading=(categoriesList)=>{
    const treesList=document.getElementById("trees-List")
        treesList.innerHTML=" ";
   for (const category of categoriesList){
        const treesCategoryAdd=document.createElement("div")
    treesCategoryAdd.innerHTML=` <ul class="p-2">
            <button id="category-${category.id}" onclick="allTrees('${category.id}')" class=" text-left trees-left btn  bg-white w-full border-none">${category.category_name}</button>
           </ul>`
    treesList.append(treesCategoryAdd);
   }
    }
    const allTrees=(id)=>{
        const allTreesOfEachUrl=`https://openapi.programming-hero.com/api/category/${id}`
        fetch(allTreesOfEachUrl)
        .then((response) => response.json())
        .then((treesListOfEachCategory)=> treeByCategory(treesListOfEachCategory.plants))
}
const treeByCategory=(allTrees)=>{
    const allTreesList=document.getElementById("trees-List-all")
    allTreesList.innerHTML=" ";
    for(const tree of allTrees){

        
        const treesByCategory1=document.createElement("div")
        treesByCategory1.innerHTML=`<div id="trees-List-all" class=" bg-green-100 border-2 rounded-2xl">
       <img class="h-[150px] w-full object-cover bg-gray-200 rounded-2xl" src="${tree.image}" alt="${tree.name}">
       <div class="px-2">
        <h2 id="tree-name-${tree.name}" class="font-bold text-lg">${tree.name}</h2>
        <p class="text-[10px] flex-grow ">${tree.description.slice(0,50)}</p>
        <div class="justify-between flex flex-row py-1 ">
        <button class="btn border-t-neutral-50 rounded-2xl text-sm">${tree.category}</button>
          <button class="flex items-center text-center justify-center gap-4"><img src="./assets/taka-symbol.png" class="w-[10px] h-[10px] "><p id="price-${tree.id}">${tree.price}</p></button>
        </div><button id="trees-${tree.id}" class="cart-button btn btn-primary w-full rounded-2xl py-1">Add to Cart</button></div>`
    allTreesList.append(treesByCategory1);
    }

const cartButtons = document.querySelectorAll(".cart-button");
for (let cartBtn of cartButtons) {
  cartBtn.addEventListener("click", function () {
    const cartContainer = document.getElementById("cart-container");
    const productTitle = cartBtn.parentNode.children[0].innerText;
    const image=cartBtn.parentNode.children[0]
    const productPrice = Number(cartBtn.parentNode.children[2].children[1].children[1].innerText);
    const totalPriceElement = document.getElementById("cart-total-price");
    const currentTotalPrice = Number(totalPriceElement.innerText);
    const newTotalPrice = currentTotalPrice + productPrice;
    totalPriceElement.innerText = newTotalPrice.toFixed(2);
    const newCart = document.createElement("div");
    newCart.innerHTML =` <div class="flex items-center text-center justify-between bg-gray-200  rounded-xl px-5">
                <div class="block ">
                    <p>${productTitle}</p>
                    <div class="flex flex-row items-center"><p>${productPrice}</p><span><i class="fa-solid fa-xmark"></i>1</span></div>
                </div>
                <div>
                    <i class="fa-solid fa-xmark"></i>
                </div>
            </div>`;
    cartContainer.append(newCart);
  });
}

}
treesTyped();
