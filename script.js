// Get the saved cart, or an empty list if nothing is saved
function getCart() {
    var savedCart = localStorage.getItem("cart");
    if (savedCart == null) {
        return [];
    }
    return JSON.parse(savedCart);
}

function addToCart(bookName, bookPrice) {
    var cart = getCart();
    cart.push({ name: bookName, price: bookPrice });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(bookName + " has been added to your cart.");
}

function removeFromCart(number) {
    var cart = getCart();
    cart.splice(number, 1); // remove 1 item at this position
    localStorage.setItem("cart", JSON.stringify(cart));
    showCart();
}

function showCart() {
    var cartList = document.getElementById("cartList");
    var totalPrice = document.getElementById("totalPrice");
    var cart = getCart();

    if (cart.length == 0) {
        cartList.innerHTML = "<p class='center'>Your cart is empty.</p>";
        totalPrice.innerHTML = "";
        return;
    }

    var table = "<table><tr><th>Book</th><th>Price</th><th>Action</th></tr>";
    var total = 0;

    for (var i = 0; i < cart.length; i++) {
        table += "<tr><td>" + cart[i].name + "</td>";
        table += "<td>Rs. " + cart[i].price + "</td>";
        table += "<td><button onclick='removeFromCart(" + i + ")'>Remove</button></td></tr>";
        total = total + cart[i].price;
    }

    cartList.innerHTML = table + "</table>";
    totalPrice.innerHTML = "Total: Rs. " + total;
}

function searchBooks() {
    var searchText = document.getElementById("searchBox").value.toLowerCase().trim();
    var books = document.getElementsByClassName("book");
    var headings = document.getElementsByClassName("category-name");
    var found = 0;

    // Show only the books whose title has the search text
    for (var i = 0; i < books.length; i++) {
        var title = books[i].getElementsByTagName("h3")[0].innerHTML.toLowerCase();
        if (title.includes(searchText)) {
            books[i].style.display = "";
            found++;
        } else {
            books[i].style.display = "none";
        }
    }

    // Hide category headings while searching
    for (var j = 0; j < headings.length; j++) {
        if (searchText == "") {
            headings[j].style.display = "";
        } else {
            headings[j].style.display = "none";
        }
    }

    if (found == 0) {
        document.getElementById("noResult").innerHTML = "No book found.";
    } else {
        document.getElementById("noResult").innerHTML = "";
    }
}

// Show the cart only on the cart page
if (document.getElementById("cartList") != null) {
    showCart();
}
