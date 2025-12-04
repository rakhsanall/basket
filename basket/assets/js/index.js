const cards = document.querySelector(".cards");
const basketItems = JSON.parse(localStorage.getItem("basketItems")) || [];
const FavoriteItems = JSON.parse(localStorage.getItem("FavoriteItems")) || [];
const counter = document.querySelector(".counter");

const searchButton = document.querySelector(".searchButton");
const input = document.querySelector(".input");

fetch("https://fakestoreapi.com/products")
  .then((res) => res.json())
  .then((data) => {
    renderUI(data);
  });

function Search() {
  const result = [];
  fetch("https://fakestoreapi.com/products")
    .then((res) => res.json())
    .then((data) => {
      for (let i = 0; i < data.length; i++) {
        if (data[i].title.toLowerCase().includes(input.value.toLowerCase())) {
          console.log(data[i].title);
          result.push(data[i]);
        }
      }

      if (result.length === 0) {
        cards.innerHTML = '<p>mehsul yoxdur</p>';
      } else {
        renderUI(result);
      }
    });
}


function AddToBasket(id) {
  fetch(`https://fakestoreapi.com/products/${id}`)
    .then((res) => res.json())
    .then((data) => {
      const target = basketItems.find((item) => item.id == id);
      if (!target) {
      
        const newObject={...data,quantity:1}
        console.log(target)    
        basketItems.push(newObject);
      } else {
        target.quantity += 1;
      }
      localStorage.setItem("basketItems", JSON.stringify(basketItems));
      counter.innerHTML = basketItems.length;
    });
}

function AddToFavorites(id) {
  fetch(`https://fakestoreapi.com/products/${id}`)
    .then((res) => res.json())
    .then((data) => {
      const target = FavoriteItems.find((item) => item.id == id);
      if (!target) {
        FavoriteItems.push(data);
        localStorage.setItem("FavoriteItems", JSON.stringify(FavoriteItems));
        renderFavoritesUI(FavoriteItems);
      } else {
        alert("BU MEHSUL ARTIQ VAR");
      }
    });
}
function renderUI(products) {
  let str = ``;
  for (let i = 0; i < products.length; i++) {
    str += `
         <div class="card column">
              <img
                src="${products[i].image}"
                alt=""
              />
              <div class="text">
                <h3> ${products[i].title}</h3>
                <p> ${products[i].category}</p>
                <span> ${products[i].price} azn</span>
                <button onclick="AddToBasket(${products[i].id})">Add to basket</button>
                  <button onclick="AddToFavorites(${products[i].id})">Favorite</button>
              </div>
            </div>
        
        `;
    cards.innerHTML = str;
    counter.innerHTML = basketItems.length;
  }
}
