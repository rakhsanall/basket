const basket = document.querySelector(".basket");
const counter = document.querySelector(".counter");
const basketItems = JSON.parse(localStorage.getItem("basketItems")) || [];


function renderBasketUI(items) {
  let str = ``;
  for (let i = 0; i < items.length; i++) {
    str += `
        
             <tr>
        <td><img src="${items[i].image}" /></td>
        <td>${items[i].quantity} ${items[i].title}</td>
        <td>${items[i].category}</td>
        <td>${items[i].price}</td>
        <td> <button onclick="RemoveItem(${items[i].id})">Remove</button></td>
      </tr>               
        `;
  }
  basket.innerHTML = str;
  counter.innerHTML = basketItems.length;
}



function RemoveItem(id) {
  const target = basketItems.find((item) => item.id == id);
  const indexOfTarget = basketItems.indexOf(target);
  basketItems.splice(indexOfTarget, 1);
  localStorage.setItem("basketItems", JSON.stringify(basketItems));
  renderBasketUI(basketItems);
}


window.onload =()=>{
renderBasketUI(basketItems);
}