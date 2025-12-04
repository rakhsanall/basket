const favorites = document.querySelector(".favorites");
const FavoriteItems = JSON.parse(localStorage.getItem("FavoriteItems")) || [];
const basketItems = JSON.parse(localStorage.getItem("basketItems")) || [];
const counter = document.querySelector(".counter");

function renderFavoritesUI(items) {
  let str = ``;
  for (let i = 0; i < items.length; i++) {
    str += `
       
            <div class="card column">
              <img
                src="${items[i].image}"
                alt=""
              />
              <div class="text">
                <h3>Name: ${items[i].title}</h3>
                <p>Kateqoriyasi: ${items[i].category}</p>
                <span>Qiymeti: ${items[i].price} azn</span>
                  <button onclick="RemoveItem(${items[i].id})">Remove</button>
              </div>
            </div>        
        `;
  }
  favorites.innerHTML = str;
  counter.innerHTML = basketItems.length;
}

renderFavoritesUI(FavoriteItems);

function RemoveItem(id) {
  const target = FavoriteItems.find((item) => item.id == id);
  const indexOfTarget = FavoriteItems.indexOf(target);
  FavoriteItems.splice(indexOfTarget, 1);
  localStorage.setItem("FavoriteItems", JSON.stringify(FavoriteItems));
  renderFavoritesUI(FavoriteItems);
}