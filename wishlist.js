document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("search");
  const wishlist = document.getElementById("wishlist");
  const addButton = document.getElementById("add-btn");
  const itemNameInput = document.getElementById("item-name");
  const itemConditionInput = document.getElementById("item-condition");
  const itemPriceInput = document.getElementById("item-price");

  // Search Wishlist Items
  searchInput.addEventListener("input", function () {
    const searchValue = searchInput.value.toLowerCase();
    const items = document.querySelectorAll(".wishlist .item");

    items.forEach((item) => {
      const itemName = item.querySelector("h3").textContent.toLowerCase();
      if (itemName.includes(searchValue)) {
        item.style.display = "flex";
      } else {
        item.style.display = "none";
      }
    });
  });

  // Remove Item from Wishlist
  wishlist.addEventListener("click", function (event) {
    if (event.target.classList.contains("remove-btn")) {
      event.target.closest(".item").remove();
    }
  });

  // Add Item to Wishlist
  addButton.addEventListener("click", function () {
    const name = itemNameInput.value.trim();
    const condition = itemConditionInput.value.trim();
    const price = itemPriceInput.value.trim();

    if (name === "" || condition === "" || price === "") {
      alert("Please fill in all fields!");
      return;
    }

    // Create new wishlist item
    const newItem = document.createElement("div");
    newItem.classList.add("item");
    newItem.innerHTML = `
      <img src="placeholder.jpg" alt="${name}" class="item-img" />
      <div class="item-details">
        <h3>${name}</h3>
        <p>Condition: ${condition}</p>
        <p>Price: ₹${price}</p>
        <button class="remove-btn">Remove</button>
      </div>
    `;

    wishlist.appendChild(newItem);

    // Clear input fields after adding
    itemNameInput.value = "";
    itemConditionInput.value = "";
    itemPriceInput.value = "";
  });
});
