const categoriesConatiner = document.getElementById("categories-container");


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
loadCategories();