const categoriesConatiner = document.getElementById("categories-container");
const tressConatiner = document.getElementById("trees-container");
const loadingSpinner = document.getElementById("loading-spinner");
const allTreesButton = document.getElementById("all-tress-btn");



function showLoading (){
    loadingSpinner.classList.remove("hidden");
    tressConatiner.innerHTML = "";
}




function hideLoading(){
    loadingSpinner.classList.add("hidden")
}



async function loadCategories (){
const res = await fetch("https://openapi.programming-hero.com/api/categories");

const data = await res.json();
console.log(data);
//console.log(categoriesConatiner);

data.categories.forEach((category) =>  {
//console.log(category);
const btn = document.createElement("button");
btn.className = "btn btn-outline w-full";
btn.textContent = category.category_name;
btn.onclick = () => selectCategory(category.id, btn);
categoriesConatiner.appendChild(btn);
});
}



async function selectCategory (categoryID, btn){
console.log(categoryID, btn);
showLoading();

const allButtons = document.querySelectorAll("#categories-container button, #all-tress-btn");
console.log(allButtons);

allButtons.forEach((btn) => {
    btn.classList.remove("btn-primary");
    btn.classList.add("btn-outline");
});

btn.classList.add("btn-primary");
btn.classList.remove("btn-outline");

const res = await fetch(`https://openapi.programming-hero.com/api/category/${categoryID}`);
const data = await res.json();

console.log(data);
displayTrees(data.plants);

hideLoading();

}


allTreesButton.addEventListener("click", () =>{
    //button style
    const allButtons = document.querySelectorAll("#categories-container button, #all-tress-btn");
console.log(allButtons);

allButtons.forEach((btn) => {
    btn.classList.remove("btn-primary");
    btn.classList.add("btn-outline");

    loadTress();
});

allTreesButton.add("btn-primary");
allTreesButton.remove("btn-outline");

})



async function loadTress() {
    showLoading();
    const res = await fetch("https://openapi.programming-hero.com/api/plants");
    const data = await res.json();

    hideLoading();
    displayTrees(data.plants);
}



function displayTrees(trees){
    console.log(trees);
    trees.forEach((tree) =>{
        console.log(tree);
    
const card = document.createElement("div");
card.className = "card bg-base-100 shadow-sm";
card.innerHTML = `
  <figure>
    <img src="${tree.image}" class="h-48 w-full"/>
  </figure>
  <div class="card-body">
    <h2 class="card-title">${tree.name}</h2>
    <p class="line-clamp-2">${tree.description}</p>  
    
    <div class="badge badge-success">${tree.category}</div>
    <div class="flex justify-between items-center">
        <h2 class="font-bold text-xl text-[#4ade80]">${tree.price}</h2>
      <button class="btn border-none text-white bg-[#4ade80] hover:bg-[#3bbd6d] ">Buy Now</button>
    </div>
  </div>

`;

tressConatiner.appendChild(card);
});
}


loadCategories();
loadTress();

