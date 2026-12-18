
// ==========================================
// STUDYHUB JAVASCRIPT
// ==========================================

// ================= CART =================

let cart = JSON.parse(localStorage.getItem("studyhubCart")) || [];

function addToCart(name, price) {

    cart.push({
        name: name,
        price: Number(price)
    });

    localStorage.setItem(
        "studyhubCart",
        JSON.stringify(cart)
    );

    updateCart();

    const popup = document.getElementById("cartPopup");

    if (popup) {
        popup.classList.add("show");
    }

    alert(name + " added to cart!");
}


function updateCart() {

    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += Number(item.price);

        const div = document.createElement("div");
        div.className = "cart-item";

        const name = document.createElement("span");
        name.textContent = item.name;

        const details = document.createElement("span");
        details.textContent = "₹" + item.price + " ";

        const removeButton = document.createElement("button");
        removeButton.textContent = "×";
        removeButton.style.color = "red";
        removeButton.style.border = "none";
        removeButton.style.background = "none";

        removeButton.addEventListener("click", () => {
            removeFromCart(index);
        });

        details.appendChild(removeButton);

        div.append(name, details);
        cartItems.appendChild(div);

    });

    cartTotal.textContent = total.toFixed(2);
}


function removeFromCart(index) {

    cart.splice(index, 1);

    localStorage.setItem(
        "studyhubCart",
        JSON.stringify(cart)
    );

    updateCart();
}


function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert(
        "Demo checkout successful!\n\n" +
        "Real payment will be added later."
    );

    cart = [];

    localStorage.removeItem("studyhubCart");

    updateCart();

    const popup = document.getElementById("cartPopup");

    if (popup) {
        popup.classList.remove("show");
    }
}


// ================= DARK MODE =================

function toggleDarkMode() {

    document.body.classList.toggle("dark");

    const darkMode =
        document.body.classList.contains("dark");

    localStorage.setItem("darkMode", darkMode);

}


function loadDarkMode() {

    const darkMode = localStorage.getItem("darkMode");

    if (darkMode === "true") {
        document.body.classList.add("dark");
    }

}


// ================= SEARCH =================

function searchNotes() {

    const input = document.getElementById("searchInput");

    if (!input) return;

    const query = input.value.trim();

    if (query === "") {
        alert("Please enter something to search.");
        return;
    }

    alert(
        "Searching for: " + query +
        "\nDatabase search will be connected later."
    );

}


// ================= BRANCH =================

function openBranch(branch) {

    localStorage.setItem("selectedBranch", branch);

    alert("You selected " + branch);

}


// ================= YEAR =================

function selectYear(year) {

    localStorage.setItem("selectedYear", year);

    alert("You selected " + year);

}


// ================= REGISTER WITH MYSQL =================

async function registerUser(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;

    try {

        const response = await fetch(
            "http://localhost:5000/api/auth/register",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name,
                    email,
                    password
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Registration failed");
            return;
        }

        alert("Account created successfully!");

        window.location.href = "login.html";

    } catch (error) {

        console.error(error);

        alert("Backend server check karo!");

    }

}


// ================= LOGIN WITH MYSQL =================

async function loginUser(event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {

        const response = await fetch(
            "http://localhost:5000/api/auth/login",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email,
                    password
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Login failed");
            return;
        }

        // Store logged-in user information
        localStorage.setItem(
            "studyhubUser",
            JSON.stringify(data.user)
        );

        alert("Login successful! Welcome " + data.user.name);

        window.location.href = "index.html";

    } catch (error) {

        console.error(error);

        alert("Backend server check karo!");

    }

}


// ================= LOAD NOTES FROM MYSQL =================

async function loadNotes() {

    const notesGrid = document.getElementById("notesGrid");

    if (!notesGrid) return;

    notesGrid.textContent = "Loading notes...";

    try {

        const response = await fetch(
            "http://localhost:5000/api/notes"
        );

        if (!response.ok) {
            throw new Error("Unable to fetch notes");
        }

        const notes = await response.json();

        notesGrid.innerHTML = "";

        if (notes.length === 0) {

            notesGrid.textContent =
                "No notes available right now.";

            return;

        }

        notes.forEach(note => {

            const card = document.createElement("div");
            card.className = "note-card";

            const icon = document.createElement("div");
            icon.className = "note-icon";
            icon.textContent = "📚";

            const content = document.createElement("div");
            content.className = "note-content";

            const title = document.createElement("h3");
            title.textContent = note.title;

            const description = document.createElement("p");
            description.textContent =
                note.description || "Complete study notes.";

            const tag = document.createElement("span");
            tag.className = "tag";
            tag.textContent = "Engineering Notes";

            const price = document.createElement("strong");
            price.textContent =
                "₹" + Number(note.price).toFixed(2);

            const button = document.createElement("button");
            button.textContent = "Buy";

            button.addEventListener("click", function () {
                addToCart(note.title, note.price);
            });

            const bottom = document.createElement("div");
            bottom.className = "note-bottom";

            bottom.append(price, button);

            content.append(tag, title, description, bottom);

            card.append(icon, content);

            notesGrid.appendChild(card);

        });

    } catch (error) {

        console.error("Notes loading error:", error);

        notesGrid.textContent =
            "Unable to load notes. Please check backend server.";

    }

}


// ================= PAGE LOAD =================

document.addEventListener("DOMContentLoaded", function () {

    loadDarkMode();

    updateCart();

    loadNotes();

});
