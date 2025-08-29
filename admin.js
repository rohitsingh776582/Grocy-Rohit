let submit = document.getElementById("submit");
let cardContainer = document.getElementById("cardContainer");
let admin_panel = document.getElementById("admin-panel");
let fruitNameInput = document.getElementById("fruitName")
let fruitPriceInput = document.getElementById("fruitPrice");
let fruitImageInput = document.getElementById("fruitImage");
let update_sumit = document.getElementById("update_sumit");

let tdata = JSON.parse(localStorage.getItem("tdata")) || [];

submit.addEventListener("click", function (e) {
    e.preventDefault();


    let fruitName = fruitNameInput.value.trim();
    let fruitPrice = fruitPriceInput.value.trim();
    let fruitImage = fruitImageInput.value.trim();

    if (fruitName === "") {
        alert("Name cannot be empty");
        return;
    }

    if (fruitPrice === "") {
        alert("Price cannot be empty");
        return;
    }

    if (fruitImage === "") {
        alert("Image URL cannot be empty");
        return;
    }


    let success = document.createElement("p");
    success.classList.add("p_success");  // ✅ Corrected spelling
    success.innerText = "Added successfully!";
    document.body.appendChild(success);

    setTimeout(function () {

        success.remove();

    }, 2000)


    let Admin = {

        productid: Date.now(),
        fruitName: fruitName,
        fruitPrice: fruitPrice,
        fruitImage: fruitImage
    };

    tdata.unshift(Admin);
    localStorage.setItem("tdata", JSON.stringify(tdata));

    // ✅ This clears the input fields
    fruitNameInput.value = "";
    fruitPriceInput.value = "";
    fruitImageInput.value = "";
    showDAta();


});

//show the image 


function showDAta() {

    cardContainer.innerHTML = "";
    for (let i = 0; i < tdata.length; i++) {
        const Admindiv = document.createElement("div");
        Admindiv.classList.add("card1");

        Admindiv.innerHTML = `
          <img src = "${tdata[i].fruitImage}" alt= "${tdata[i].fruitName}"}
          <h3> ${tdata[i].fruitName} </h3>
          <p class="aminp">  ₹ ${tdata[i].fruitPrice} </p>
          <div>
              <button class="one" onclick="deleteFruit(${i})"> Delete </button>
              <button class="two" onclick="editFruit(${i})" > UPdate </button>
          <div>
        `
        cardContainer.appendChild(Admindiv);

    }
}

showDAta()

// delet button 
function deleteFruit(index) {
    tdata.splice(index, 1);
    localStorage.setItem("tdata", JSON.stringify(tdata));
    showDAta();
}

// editFruit


let index1 = 0;

function editFruit(index) {

    let a_data = tdata[index];
    fruitNameInput.value = a_data.fruitName;
    fruitImageInput.value = a_data.fruitImage;
    fruitPriceInput.value = a_data.fruitPrice;
    index1 = index;
    submit.style.display = "none"
    update_sumit.style.display = "block"

}

update_sumit.addEventListener("click",
    function Udate() {
        tdata[index1].fruitImage = fruitImage.value;
        tdata[index1].fruitName = fruitName.value;
        tdata[index1].fruitPrice = fruitPrice.value;
        localStorage.setItem("tdata", JSON.stringify(tdata));

        fruitNameInput.value = ""
        fruitPriceInput.value = ""
        fruitImageInput.value = ""
        submit.style.display = "block"
        update_sumit.style.display = "none"
        showDAta();


    })
