const form = document.getElementById("product-form");
const rows = document.getElementById("product-rows");
const count = document.getElementById("product-count");
const fields = form.elements;

let editedRow = null;

function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

function stockBadge(stock) {
    const badge = document.createElement("span");

    if (stock === 0) {
        badge.className = "badge badge-danger";
        badge.textContent = "Out of Stock";
    } else if (stock <= 5) {
        badge.className = "badge badge-warning";
        badge.textContent = `Low Stock (${stock})`;
    } else {
        badge.className = "badge badge-success";
        badge.textContent = `In Stock (${stock})`;
    }

    return badge;
}

function fillRow(row) {
    const cells = row.cells;
    const sku = document.createElement("strong");
    sku.textContent = `#${fields.sku.value}`;

    cells[0].replaceChildren(sku);
    cells[1].textContent = fields.product_name.value;
    cells[2].textContent = capitalize(fields.category.value);
    cells[3].textContent = `$${Number(fields.price.value).toFixed(2)}`;
    cells[4].replaceChildren(stockBadge(Number(fields.stock.value)));

    row.dataset.releaseDate = fields.release_date.value;
    row.dataset.description = fields.description.value;
    row.dataset.active = fields.is_active.checked;
}

function createRow() {
    const row = rows.insertRow();

    for (let i = 0; i < 5; i++) {
        row.insertCell();
    }

    const actions = row.insertCell();
    actions.style.textAlign = "right";
    actions.innerHTML = '<a href="#add-product" class="btn btn-secondary btn-sm">Edit</a>';

    return row;
}

function editRow(row) {
    editedRow = row;

    const cells = row.cells;
    const stock = cells[4].textContent.match(/\d+/);

    fields.sku.value = cells[0].textContent.trim().replace("#", "");
    fields.product_name.value = cells[1].textContent.trim();
    fields.category.value = cells[2].textContent.trim().toLowerCase();
    fields.price.value = cells[3].textContent.trim().replace("$", "");
    fields.stock.value = stock ? stock[0] : 0;
    fields.release_date.value = row.dataset.releaseDate || "";
    fields.description.value = row.dataset.description || "";
    fields.is_active.checked = row.dataset.active !== "false";
    fields.sku.setCustomValidity("");
}

function checkSku() {
    const taken = [...rows.rows].some(
        (row) => row !== editedRow && row.cells[0].textContent.trim() === `#${fields.sku.value}`
    );

    fields.sku.setCustomValidity(taken ? "This SKU is already used" : "");
}

rows.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
        editRow(event.target.closest("tr"));
    }
});

document.getElementById("add-button").addEventListener("click", () => {
    form.reset();
});

fields.sku.addEventListener("input", checkSku);

form.addEventListener("submit", (event) => {
    event.preventDefault();
    checkSku();

    if (!form.reportValidity()) {
        return;
    }

    fillRow(editedRow || createRow());
    count.textContent = `Showing ${rows.rows.length} sample catalog products`;
    form.reset();
});

form.addEventListener("reset", () => {
    editedRow = null;
    fields.sku.setCustomValidity("");
});
