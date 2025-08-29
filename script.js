let searchForm = document.querySelector('.search-form');
document.querySelector('#search-btn').onclick = () => {
  searchForm.classList.toggle('active');
  Menu.classList.remove('active');
  ShoppingCart.classList.remove('active');
  Login.classList.remove('active');
}
let ShoppingCart = document.querySelector('.shopping-cart');
document.querySelector('#cart-btn').onclick = () => {
  ShoppingCart.classList.toggle('active');
  Menu.classList.remove('active');
  searchForm.classList.remove('active');
  Login.classList.remove('active');
}
let Login = document.querySelector('.login-form');
document.querySelector('#login-btn').onclick = () => {
  Login.classList.toggle('active');
  Menu.classList.remove('active');
  searchForm.classList.remove('active');
  ShoppingCart.classList.remove('active');
}
let Menu = document.querySelector('.navbar');
document.querySelector('#menu-btn').onclick = () => {
  Menu.classList.toggle('active');
  searchForm.classList.remove('active');
  ShoppingCart.classList.remove('active');
  Login.classList.remove('active');
}
window.onscroll = () => {
  Menu.classList.remove('active');
  searchForm.classList.remove('active');
  ShoppingCart.classList.remove('active');
  Login.classList.remove('active');
}


var swiper = new Swiper(".product-slider", {
  loop: true,
  spaceBetween: 20,
  breakpoints: {
    0: {
      slidesPerView: 1,

    },
    
    750: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});



//new 

let Add_Dessert = document.querySelector("#Add_Dessert");
const menu = document.getElementById("menu");
let Shop = document.querySelector(".shopping-cart");
let totalprice = document.querySelector("#total-price");
let search_box = document.querySelector("#search-box");

let tdata = JSON.parse(localStorage.getItem("tdata")) || [];
let cartItems = JSON.parse(localStorage.getItem("cart")) || [];


// document.getElementById("Add_Dessert").addEventListener("click", function (event) {
//   let dessert_name = document.querySelector("#dessert-name").value.trim();
//   let dessert_price = document.querySelector("#dessert-price").value.trim();
//   let dessert_image = document.querySelector("#dessert-image").value.trim();

//   //Check if any field is empty
//   if (!dessert_name || !dessert_price || !dessert_image) {
//     event.preventDefault();
//     alert("Please fill are requred ");
//     return;
//   }


//   event.preventDefault(); // prevent default form submission

//   let enterdata = {
//     productid: Date.now(),
//     fruitName: dessert_name,
//     fruitPrice: dessert_price,
//     fruitImage: dessert_image
//   };

//   tdata.unshift(enterdata);
//   localStorage.setItem("tdata", JSON.stringify(tdata));

//   //Clear form inputs
//   document.querySelector("#dessert-name").value = "";
//   document.querySelector("#dessert-price").value = "";
//   document.querySelector("#dessert-image").value = "";

//   Addtata(); // assuming this function renders the data to UI
// });

Addtata();


function Addtata() {
  menu.innerHTML = "";
  for (let i = 0; i < tdata.length; i++) {
    const item = document.createElement("div");
    item.classList.add("item");
    item.innerHTML = `
          <img src="${tdata[i].fruitImage}" alt="${tdata[i].fruitName}">
          <h2>${tdata[i].fruitName}</h2>
          <p class="price">₹ ${parseFloat(tdata[i].fruitPrice).toFixed(2)}</p>
          <button onclick="Addtocart(${i})">Add to Cart</button>
        `;
    menu.appendChild(item);
  }
}


function Addtocart(i) {
  const existingItem = cartItems.find(function (item) {
    if (item.productid === tdata[i].productid) {
      return true
    }
    else {
      false
    }
  })

  if (existingItem) {
    existingItem.count = (existingItem.count || 1) + 1;
  }
  else {
    const cretItem = {
      productid: tdata[i].productid,
      fruitName: tdata[i].fruitName,
      fruitPrice: parseFloat(tdata[i].fruitPrice),
      fruitImage: tdata[i].fruitImage,
      count: 1
    };
    cartItems.push(cretItem);
  }

  localStorage.setItem("cart", JSON.stringify(cartItems));
  showSuccessAlert("Item added to cart successfully!");
  renderCart();
}


// pop Successfully
function showSuccessAlert(message) {
  const alertBox = document.createElement("div");
  alertBox.classList.add("sussegully");
  alertBox.textContent = message;
  document.body.appendChild(alertBox);

  // Hide after 2 seconds
  setTimeout(() => {
    alertBox.remove();
  }, 2000);
}


function renderCart() {
  let total = 0;
  Shop.innerHTML = "";
  cartItems.forEach((item, index) => {


    const productDiv = document.createElement("div");
    productDiv.classList.add("product");
    productDiv.innerHTML = `
      <div class="box">
        <img src="${item.fruitImage}" alt="${item.fruitName}" />
        <p> </p>
        <div class="content">
          <h3>${item.fruitName}</h3>
          <span class="price">₹ ${Number(item.fruitPrice).toFixed(2)}</span>
 
        </div>

        <div class="Plus">
          <button class="one" onclick="add(${index})"><i class="fa-solid fa-plus"></i></button> 
           <p class="one1" id="one1-${index}"> ${item.count || 1} </p>
          <button class="three" onclick="subtract(${index})"><i class="fa-solid fa-minus"></i></button>
          <button class="two" onclick="Delete(${index})"><i class="fa-solid fa-trash-can"></i></button>
        </div>
    
      </div>
    `;

    Shop.appendChild(productDiv);
    //total += item.fruitPrice;
    total += (item.fruitPrice * (item.count || 1));


  });


  // Append total price after the loop
  const h3 = document.createElement("h3");
  h3.classList.add("total");
  h3.innerText = "Total Price ₹ " + total;
  Shop.appendChild(h3);

}

Addtata();
renderCart();

// add
let addto = 0;
let count = 1;

// delet data 
function Delete(index) {
  cartItems.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cartItems));
  Addtata();
  renderCart();
}

// search button 
search_box.addEventListener('input', () => {
  let found = 0;
  menu.innerHTML = "";
  for (let i = 0; i < tdata.length; i++) {
    if (tdata[i].fruitName.toLowerCase() === search_box.value.toLowerCase().trim()) {
      found = true;
      const item = document.createElement("div");
      item.classList.add("item");
      item.innerHTML = `
            <img src="${tdata[i].fruitImage}" alt="${tdata[i].fruitName}">
            <h2>${tdata[i].fruitName}</h2>
            <p class="price">$${parseFloat(tdata[i].fruitPrice).toFixed(2)}</p>
            <button onclick="Addtocart(${i})">Add to Cart</button>
          `;
      menu.appendChild(item);

    }
  }

  if (found == 0) {
    let div1 = document.createElement("div");
    div1.innerHTML = ` <h2 style="color:red; text-align:center"> No results found....  </h2> `
    menu.appendChild(div1);
  }

  if (search_box.value.trim() === "") {
    Addtata();
  }
})



//  more add quintity

function add(index) {

  cartItems[index].count = (cartItems[index].count || 1) + 1;  // Increase count for specific item

  addto += cartItems[index].fruitPrice;

  console.log("add price", addto);
  console.log("count", cartItems[index].count);
  // Update the count in the HTML
  let countCartItem = document.getElementById(`one1-${index}`);
  if (countCartItem) {
    countCartItem.innerText = cartItems[index].count;
  }

  renderCart();
}



//test
function subtract(index) {
  // Decrease the count of the specific item in cart, but not below 1
  if (cartItems[index].count > 1) {
    cartItems[index].count -= 1;
    addto -= cartItems[index].fruitPrice;
    console.log("add price", addto);
  } else {
    console.log("Count is already at minimum.");
  }

  // Update the quantity displayed in the UI
  let countCartItem = document.getElementById(`one1-${index}`);
  if (countCartItem) {
    countCartItem.innerText = cartItems[index].count;
    console.log("---", countCartItem);
  }

  renderCart();
}
