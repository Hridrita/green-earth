const categoriesConatiner = document.getElementById("categories-container");
const tressConatiner = document.getElementById("trees-container");
const loadingSpinner = document.getElementById("loading-spinner");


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
categoriesConatiner.appendChild(btn);
});
}


async function loadTress() {
    loadingSpinner.classList.remove("hidden");

    const res = await fetch("https://openapi.programming-hero.com/api/plants");
    const data = await res.json();

    loadingSpinner.classList.add("hidden");
    displayTrees(data);
    
}

function displayTrees(trees){
    console.log(trees);
    trees.plants.forEach((tree) =>{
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

