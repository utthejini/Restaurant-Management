// ======================================
// USER LOGIN / DASHBOARD
// ======================================

async function logout() {
    try {
        const response = await fetch("api/logout", {
            method: "POST"
        });

        if (response.redirected) {
            window.location.href = response.url;
        } else if (response.ok) {
            window.location.href = "login.html";
        } else {
            alert("Logout failed. Please try again.");
        }

    } catch (error) {
        console.error("Logout error:", error);
        alert("Unable to contact the server. Please try again.");
    }
}


// Display current user

// Display current user from the server-side session

const currentUserElement =
    document.getElementById("currentUser");

const currentRoleElement =
    document.getElementById("currentRole");

if (currentUserElement && currentRoleElement) {

    fetch("api/session")
        .then(response => {
            if (!response.ok) {
                throw new Error("Session not available");
            }

            return response.json();
        })
        .then(user => {
            currentUserElement.textContent =
                user.username;

            currentRoleElement.textContent =
                user.role;
        })
        .catch(error => {
            console.error(
                "Unable to load session details:",
                error
            );

            window.location.href = "login.html";
        });
}


// ======================================
// MENU MANAGEMENT
// ======================================

const menuForm =
    document.getElementById("menuForm");


// Run only on menu.html

if (menuForm) {

    menuForm.addEventListener("submit", function(event) {

        event.preventDefault();


        // Get values

        const itemName =
            document.getElementById("itemName").value.trim();

        const itemCategory =
            document.getElementById("itemCategory").value;

        const itemPrice =
            document.getElementById("itemPrice").value;

        const itemDescription =
            document.getElementById("itemDescription").value.trim();


        // Error elements

        const nameError =
            document.getElementById("itemNameError");

        const categoryError =
            document.getElementById("itemCategoryError");

        const priceError =
            document.getElementById("itemPriceError");


        let valid = true;


        // Validate name

        if (itemName === "") {

            nameError.textContent =
                "Please enter item name.";

            nameError.style.color = "red";

            valid = false;

        } else {

            nameError.textContent = "";

        }


        // Validate category

        if (itemCategory === "") {

            categoryError.textContent =
                "Please select category.";

            categoryError.style.color = "red";

            valid = false;

        } else {

            categoryError.textContent = "";

        }


        // Validate price

        if (
            itemPrice === "" ||
            Number(itemPrice) <= 0
        ) {

            priceError.textContent =
                "Please enter a valid price.";

            priceError.style.color = "red";

            valid = false;

        } else {

            priceError.textContent = "";

        }


        // Stop if invalid

        if (!valid) {
            return;
        }


        // Create new item

        const newItem = {

            id: Date.now(),

            name: itemName,

            category: itemCategory,

            price: Number(itemPrice),

            description: itemDescription

        };


        // Get existing items

        let menuItems =
            JSON.parse(
                localStorage.getItem("menuItems")
            ) || [];


        // Add new item

        menuItems.push(newItem);


        // Save to browser

        localStorage.setItem(
            "menuItems",
            JSON.stringify(menuItems)
        );


        // Clear form

        menuForm.reset();


        // Display items

        displayMenuItems();


        // Show success message

        alert("Menu item added successfully!");

    });

}


// ======================================
// DISPLAY MENU ITEMS
// ======================================

function displayMenuItems() {

    const menuContainer =
        document.getElementById("menuItems");


    // If menu container doesn't exist

    if (!menuContainer) {
        return;
    }


    // Get saved items

    const menuItems =
        JSON.parse(
            localStorage.getItem("menuItems")
        ) || [];


    // Clear container

    menuContainer.innerHTML = "";


    // No items

    if (menuItems.length === 0) {

        menuContainer.innerHTML = `
            <p>
                No menu items added yet.
            </p>
        `;

        return;
    }


    // Create cards

    menuItems.forEach(function(item) {

        const card =
            document.createElement("div");


        card.className =
            "menu-item-card";


        card.innerHTML = `

            <div class="food-icon">
                🍽️
            </div>

            <h3>
                ${item.name}
            </h3>

            <span class="category">
                ${item.category}
            </span>

            <p class="description">
                ${item.description || "No description available."}
            </p>

            <div class="price">
                ₹${item.price}
            </div>

            <button
                class="delete-btn"
                onclick="deleteMenuItem(${item.id})"
            >
                🗑️ Delete
            </button>

        `;


        menuContainer.appendChild(card);

    });

}


// ======================================
// DELETE MENU ITEM
// ======================================

function deleteMenuItem(id) {

    let menuItems =
        JSON.parse(
            localStorage.getItem("menuItems")
        ) || [];


    menuItems =
        menuItems.filter(function(item) {

            return item.id !== id;

        });


    localStorage.setItem(
        "menuItems",
        JSON.stringify(menuItems)
    );


    displayMenuItems();

}


// ======================================
// LOAD MENU ITEMS WHEN PAGE OPENS
// ======================================

if (
    document.getElementById("menuItems")
) {

    displayMenuItems();

}
// ======================================
// TABLE MANAGEMENT
// ======================================

const tablesGrid =
    document.getElementById("tablesGrid");


if (tablesGrid) {

    createTables();

}


// ======================================
// CREATE RESTAURANT TABLES
// ======================================

function createTables() {

    let tables =
        JSON.parse(
            localStorage.getItem("restaurantTables")
        );


    // Create default tables first time

    if (!tables) {

        tables = [];

        for (let i = 1; i <= 12; i++) {

            tables.push({

                id: i,

                number: i,

                status: "Available"

            });

        }


        localStorage.setItem(
            "restaurantTables",
            JSON.stringify(tables)
        );

    }


    displayTables();

}


// ======================================
// DISPLAY TABLES
// ======================================

function displayTables() {

    const container =
        document.getElementById("tablesGrid");


    if (!container) {
        return;
    }


    const tables =
        JSON.parse(
            localStorage.getItem("restaurantTables")
        ) || [];


    container.innerHTML = "";


    tables.forEach(function(table) {

        const tableCard =
            document.createElement("div");


        const statusClass =
            table.status.toLowerCase();


        tableCard.className =
            "restaurant-table " + statusClass;


        tableCard.innerHTML = `

            <div class="table-number">
                🪑
            </div>

            <h3>
                Table ${table.number}
            </h3>

            <span class="table-status">
                ${table.status}
            </span>

        `;


        tableCard.addEventListener(
            "click",
            function() {

                changeTableStatus(table.id);

            }
        );


        container.appendChild(tableCard);

    });


    updateTableCounts();

}


// ======================================
// CHANGE TABLE STATUS
// ======================================

function changeTableStatus(id) {

    let tables =
        JSON.parse(
            localStorage.getItem("restaurantTables")
        ) || [];


    const table =
        tables.find(function(table) {

            return table.id === id;

        });


    if (!table) {
        return;
    }


    // Status sequence

    if (table.status === "Available") {

        table.status = "Occupied";

    }

    else if (table.status === "Occupied") {

        table.status = "Reserved";

    }

    else {

        table.status = "Available";

    }


    localStorage.setItem(
        "restaurantTables",
        JSON.stringify(tables)
    );


    displayTables();

}


// ======================================
// UPDATE TABLE COUNTS
// ======================================

function updateTableCounts() {

    const tables =
        JSON.parse(
            localStorage.getItem("restaurantTables")
        ) || [];


    let available = 0;

    let occupied = 0;

    let reserved = 0;


    tables.forEach(function(table) {

        if (table.status === "Available") {

            available++;

        }

        else if (table.status === "Occupied") {

            occupied++;

        }

        else if (table.status === "Reserved") {

            reserved++;

        }

    });


    const availableElement =
        document.getElementById("availableCount");

    const occupiedElement =
        document.getElementById("occupiedCount");

    const reservedElement =
        document.getElementById("reservedCount");


    if (availableElement) {

        availableElement.textContent =
            available;

    }


    if (occupiedElement) {

        occupiedElement.textContent =
            occupied;

    }


    if (reservedElement) {

        reservedElement.textContent =
            reserved;

    }

}
// ======================================
// ORDER MANAGEMENT
// ======================================

const orderForm =
    document.getElementById("orderForm");


// Run only on orders.html

if (orderForm) {

    loadOrderOptions();

    displayOrders();


    // Update total when item or quantity changes

    const orderItem =
        document.getElementById("orderItem");

    const orderQuantity =
        document.getElementById("orderQuantity");


    orderItem.addEventListener(
        "change",
        calculateOrderTotal
    );

    orderQuantity.addEventListener(
        "input",
        calculateOrderTotal
    );


    // Create order

    orderForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            createOrder();

        }
    );

}


// ======================================
// LOAD TABLES AND MENU ITEMS
// ======================================

function loadOrderOptions() {

    const tableSelect =
        document.getElementById("orderTable");

    const itemSelect =
        document.getElementById("orderItem");


    if (!tableSelect || !itemSelect) {
        return;
    }


    // Load tables

    const tables =
        JSON.parse(
            localStorage.getItem("restaurantTables")
        ) || [];


    tables.forEach(function(table) {

        const option =
            document.createElement("option");

        option.value = table.number;

        option.textContent =
            "Table " + table.number +
            " - " + table.status;

        tableSelect.appendChild(option);

    });


    // Load menu items

    const menuItems =
        JSON.parse(
            localStorage.getItem("menuItems")
        ) || [];


    menuItems.forEach(function(item) {

        const option =
            document.createElement("option");

        option.value = item.id;

        option.textContent =
            item.name +
            " - ₹" +
            item.price;

        itemSelect.appendChild(option);

    });

}


// ======================================
// CALCULATE ORDER TOTAL
// ======================================

function calculateOrderTotal() {

    const itemSelect =
        document.getElementById("orderItem");

    const quantityInput =
        document.getElementById("orderQuantity");

    const totalElement =
        document.getElementById("orderTotal");


    if (!itemSelect ||
        !quantityInput ||
        !totalElement) {

        return;
    }


    const itemId =
        Number(itemSelect.value);

    const quantity =
        Number(quantityInput.value);


    const menuItems =
        JSON.parse(
            localStorage.getItem("menuItems")
        ) || [];


    const selectedItem =
        menuItems.find(function(item) {

            return item.id === itemId;

        });


    if (!selectedItem ||
        quantity <= 0) {

        totalElement.textContent = "₹0";

        return;
    }


    const total =
        selectedItem.price * quantity;


    totalElement.textContent =
        "₹" + total;

}


// ======================================
// CREATE ORDER
// ======================================

function createOrder() {

    const customerName =
        document.getElementById("customerName")
            .value.trim();

    const tableNumber =
        document.getElementById("orderTable")
            .value;

    const itemId =
        Number(
            document.getElementById("orderItem")
                .value
        );

    const quantity =
        Number(
            document.getElementById("orderQuantity")
                .value
        );


    let valid = true;


    // Clear previous errors

    document.getElementById(
        "customerNameError"
    ).textContent = "";

    document.getElementById(
        "orderTableError"
    ).textContent = "";

    document.getElementById(
        "orderItemError"
    ).textContent = "";

    document.getElementById(
        "orderQuantityError"
    ).textContent = "";


    // Customer validation

    if (customerName === "") {

        document.getElementById(
            "customerNameError"
        ).textContent =
            "Please enter customer name.";

        document.getElementById(
            "customerNameError"
        ).style.color = "red";

        valid = false;

    }


    // Table validation

    if (tableNumber === "") {

        document.getElementById(
            "orderTableError"
        ).textContent =
            "Please select a table.";

        document.getElementById(
            "orderTableError"
        ).style.color = "red";

        valid = false;

    }


    // Menu item validation

    if (!itemId) {

        document.getElementById(
            "orderItemError"
        ).textContent =
            "Please select a menu item.";

        document.getElementById(
            "orderItemError"
        ).style.color = "red";

        valid = false;

    }


    // Quantity validation

    if (quantity <= 0) {

        document.getElementById(
            "orderQuantityError"
        ).textContent =
            "Quantity must be at least 1.";

        document.getElementById(
            "orderQuantityError"
        ).style.color = "red";

        valid = false;

    }


    if (!valid) {
        return;
    }


    // Get menu item

    const menuItems =
        JSON.parse(
            localStorage.getItem("menuItems")
        ) || [];


    const selectedItem =
        menuItems.find(function(item) {

            return item.id === itemId;

        });


    if (!selectedItem) {

        alert("Menu item not found.");

        return;

    }


    // Calculate total

    const total =
        selectedItem.price * quantity;


    // Create order

    const newOrder = {

        id: Date.now(),

        customer: customerName,

        table: tableNumber,

        item: selectedItem.name,

        itemId: selectedItem.id,

        quantity: quantity,

        total: total,

        status: "Pending"

    };


    // Get existing orders

    let orders =
        JSON.parse(
            localStorage.getItem("restaurantOrders")
        ) || [];


    // Add order

    orders.push(newOrder);


    // Save orders

    localStorage.setItem(
        "restaurantOrders",
        JSON.stringify(orders)
    );


    // Reset form

    orderForm.reset();


    document.getElementById(
        "orderTotal"
    ).textContent = "₹0";


    // Refresh table

    displayOrders();


    alert("Order created successfully!");

}


// ======================================
// DISPLAY ORDERS
// ======================================

function displayOrders() {

    const tableBody =
        document.getElementById("ordersTableBody");


    if (!tableBody) {
        return;
    }


    const orders =
        JSON.parse(
            localStorage.getItem("restaurantOrders")
        ) || [];


    tableBody.innerHTML = "";


    if (orders.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="8">
                    No orders available.
                </td>
            </tr>
        `;

        updateOrderStatistics();

        return;
    }


    orders.forEach(function(order) {

        const row =
            document.createElement("tr");


        const statusClass =
            order.status.toLowerCase();


        row.innerHTML = `

            <td>
                #${order.id.toString().slice(-4)}
            </td>

            <td>
                ${order.customer}
            </td>

            <td>
                Table ${order.table}
            </td>

            <td>
                ${order.item}
            </td>

            <td>
                ${order.quantity}
            </td>

            <td>
                ₹${order.total}
            </td>

            <td>

                <button
                    class="order-status ${statusClass}"
                    onclick="changeOrderStatus(${order.id})"
                >
                    ${order.status}
                </button>

            </td>

            <td>

                <button
                    class="delete-order-btn"
                    onclick="deleteOrder(${order.id})"
                >
                    🗑️
                </button>

            </td>

        `;


        tableBody.appendChild(row);

    });


    updateOrderStatistics();

}


// ======================================
// CHANGE ORDER STATUS
// ======================================

function changeOrderStatus(id) {

    let orders =
        JSON.parse(
            localStorage.getItem("restaurantOrders")
        ) || [];


    const order =
        orders.find(function(order) {

            return order.id === id;

        });


    if (!order) {
        return;
    }


    if (order.status === "Pending") {

        order.status = "Preparing";

    }

    else if (order.status === "Preparing") {

        order.status = "Completed";

    }

    else {

        order.status = "Pending";

    }


    localStorage.setItem(
        "restaurantOrders",
        JSON.stringify(orders)
    );


    displayOrders();

}


// ======================================
// DELETE ORDER
// ======================================

function deleteOrder(id) {

    let orders =
        JSON.parse(
            localStorage.getItem("restaurantOrders")
        ) || [];


    orders =
        orders.filter(function(order) {

            return order.id !== id;

        });


    localStorage.setItem(
        "restaurantOrders",
        JSON.stringify(orders)
    );


    displayOrders();

}


// ======================================
// ORDER STATISTICS
// ======================================

function updateOrderStatistics() {

    const orders =
        JSON.parse(
            localStorage.getItem("restaurantOrders")
        ) || [];


    let pending = 0;

    let preparing = 0;

    let completed = 0;


    orders.forEach(function(order) {

        if (order.status === "Pending") {

            pending++;

        }

        else if (order.status === "Preparing") {

            preparing++;

        }

        else if (order.status === "Completed") {

            completed++;

        }

    });


    const totalElement =
        document.getElementById("totalOrders");

    const pendingElement =
        document.getElementById("pendingOrders");

    const preparingElement =
        document.getElementById("preparingOrders");

    const completedElement =
        document.getElementById("completedOrders");


    if (totalElement) {

        totalElement.textContent =
            orders.length;

    }


    if (pendingElement) {

        pendingElement.textContent =
            pending;

    }


    if (preparingElement) {

        preparingElement.textContent =
            preparing;

    }


    if (completedElement) {

        completedElement.textContent =
            completed;

    }

}
// ================================
// STAFF MANAGEMENT
// ================================

const staffForm = document.getElementById("staffForm");

if (staffForm) {

    displayStaff();

    staffForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("staffName").value.trim();
        const role = document.getElementById("staffRole").value;
        const phone = document.getElementById("staffPhone").value.trim();
        const email = document.getElementById("staffEmail").value.trim();

        if (name === "") {
            alert("Please enter staff name.");
            return;
        }

        if (role === "") {
            alert("Please select a staff role.");
            return;
        }

        if (phone === "") {
            alert("Please enter phone number.");
            return;
        }

        if (email === "") {
            alert("Please enter email address.");
            return;
        }

        const staff = JSON.parse(
            localStorage.getItem("restaurantStaff")
        ) || [];

        const newStaff = {
            id: Date.now(),
            name: name,
            role: role,
            phone: phone,
            email: email
        };

        staff.push(newStaff);

        localStorage.setItem(
            "restaurantStaff",
            JSON.stringify(staff)
        );

        staffForm.reset();

        displayStaff();
    });
}


function displayStaff() {

    const staffGrid = document.getElementById("staffGrid");

    if (!staffGrid) return;

    const staff = JSON.parse(
        localStorage.getItem("restaurantStaff")
    ) || [];

    staffGrid.innerHTML = "";

    if (staff.length === 0) {

        staffGrid.innerHTML = `
            <div class="empty-state">
                <h3>No Staff Members</h3>
                <p>Add your first staff member above.</p>
            </div>
        `;

        return;
    }

    staff.forEach(function(member) {

        const card = document.createElement("div");

        card.className = "staff-card";

        card.innerHTML = `
            <div class="staff-avatar">
                👤
            </div>

            <h3>${member.name}</h3>

            <span class="staff-role">
                ${member.role}
            </span>

            <div class="staff-details">
                📞 ${member.phone}<br>
                ✉️ ${member.email}
            </div>

            <button
                class="delete-staff-btn"
                onclick="deleteStaff(${member.id})"
            >
                🗑️ Delete
            </button>
        `;

        staffGrid.appendChild(card);
    });
}


function deleteStaff(id) {

    let staff = JSON.parse(
        localStorage.getItem("restaurantStaff")
    ) || [];

    staff = staff.filter(function(member) {
        return member.id !== id;
    });

    localStorage.setItem(
        "restaurantStaff",
        JSON.stringify(staff)
    );

    displayStaff();
}
// ================================
// REPORTS MANAGEMENT
// ================================

const reportOrdersElement = document.getElementById("reportOrders");

if (reportOrdersElement) {

    generateReports();

}


function generateReports() {

    const orders =
        JSON.parse(localStorage.getItem("restaurantOrders")) || [];

    const menu =
        JSON.parse(localStorage.getItem("menuItems")) || [];

    const staff =
        JSON.parse(localStorage.getItem("restaurantStaff")) || [];


    // ----------------------------
    // Basic Statistics
    // ----------------------------

    let totalRevenue = 0;

    let pending = 0;
    let preparing = 0;
    let completed = 0;


    orders.forEach(function(order) {

        totalRevenue += Number(order.total) || 0;

        if (order.status === "Pending") {
            pending++;
        }

        else if (order.status === "Preparing") {
            preparing++;
        }

        else if (order.status === "Completed") {
            completed++;
        }

    });


    const reportOrders =
        document.getElementById("reportOrders");

    const reportRevenue =
        document.getElementById("reportRevenue");

    const reportMenu =
        document.getElementById("reportMenu");

    const reportStaff =
        document.getElementById("reportStaff");


    if (reportOrders) {
        reportOrders.textContent = orders.length;
    }

    if (reportRevenue) {
        reportRevenue.textContent =
            "₹" + totalRevenue.toFixed(2);
    }

    if (reportMenu) {
        reportMenu.textContent = menu.length;
    }

    if (reportStaff) {
        reportStaff.textContent = staff.length;
    }


    // ----------------------------
    // Order Status
    // ----------------------------

    const reportPending =
        document.getElementById("reportPending");

    const reportPreparing =
        document.getElementById("reportPreparing");

    const reportCompleted =
        document.getElementById("reportCompleted");


    if (reportPending) {
        reportPending.textContent = pending;
    }

    if (reportPreparing) {
        reportPreparing.textContent = preparing;
    }

    if (reportCompleted) {
        reportCompleted.textContent = completed;
    }


    // ----------------------------
    // Recent Orders
    // ----------------------------

    const table =
        document.getElementById("reportOrdersTable");

    if (!table) return;

    table.innerHTML = "";


    const recentOrders =
        orders.slice(-10).reverse();


    if (recentOrders.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;">
                    No orders available
                </td>
            </tr>
        `;

        return;
    }


    recentOrders.forEach(function(order) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>#${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.item}</td>
            <td>${order.quantity}</td>
            <td>₹${Number(order.total).toFixed(2)}</td>
            <td>
                <span class="order-status ${order.status.toLowerCase()}">
                    ${order.status}
                </span>
            </td>
        `;

        table.appendChild(row);

    });

}


// ======================================
// USER REGISTRATION
// ======================================

document.addEventListener("DOMContentLoaded", function () {
    const registerForm = document.getElementById("registerForm");

    if (!registerForm) return;

    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const role = document.getElementById("role").value;

        if (!username || !password || !confirmPassword || !role) {
            alert("Please fill in all fields.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        const user = {
            username: username,
            password: password,
            role: role
        };

        localStorage.setItem("restaurantUser", JSON.stringify(user));

        console.log("Saved user:", localStorage.getItem("restaurantUser"));
        alert("Registration successful!");
        window.location.href = "login.html";
    });
});
console.log("Restaurant script.js loaded");