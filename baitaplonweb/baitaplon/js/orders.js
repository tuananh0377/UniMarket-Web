// ======================================
// ORDERS.JS - MUA NGAY & QUẢN LÝ ĐƠN HÀNG
// Dữ liệu lưu trong localStorage: "orders"
// ======================================

const ORDER_STATUS = {
    pending: { label: "Chờ xác nhận", cls: "st-pending" },
    confirmed: { label: "Đã xác nhận", cls: "st-confirmed" },
    done: { label: "Hoàn thành", cls: "st-done" },
    cancelled: { label: "Đã hủy", cls: "st-cancelled" },
    rejected: { label: "Bị từ chối", cls: "st-cancelled" }
};

function getOrders() {
    try {
        const data = JSON.parse(localStorage.getItem("orders") || "[]");
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

function saveOrders(orders) {
    localStorage.setItem("orders", JSON.stringify(orders));
}

function orderUser() {
    try {
        return JSON.parse(localStorage.getItem("currentUser"));
    } catch {
        return null;
    }
}

function orderEl(tag, className, text) {
    const node = document.createElement(tag);

    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;

    return node;
}

function buyLabel(type) {
    if (type === "Cho thuê") return "Thuê ngay";
    if (type === "Trao đổi") return "Đề nghị trao đổi";
    return "Mua ngay";
}

// ======================================
// 1. NÚT MUA NGAY (TRANG CHI TIẾT)
// ======================================

function createBuyPanel(product) {

    const panel = orderEl("div", "buy-panel");
    const user = orderUser();

    if (product.sold) {
        panel.appendChild(orderEl("p", "buy-note sold", "Sản phẩm này đã được bán."));
        return panel;
    }

    if (user && user.email === product.ownerEmail) {
        panel.appendChild(orderEl("p", "buy-note", "Đây là tin đăng của bạn."));
        return panel;
    }

    const button = orderEl("button", "btn-buy");
    button.type = "button";
    button.innerHTML = '<i class="fa-solid fa-bag-shopping"></i> ';
    button.appendChild(document.createTextNode(buyLabel(product.type)));

    button.addEventListener("click", function () {
        openOrderModal(product);
    });

    panel.appendChild(button);

    return panel;
}

function openOrderModal(product) {

    const user = orderUser();

    if (!user) {
        if (confirm("Bạn cần đăng nhập để đặt hàng. Đến trang đăng nhập ngay?")) {
            window.location.href = "login.html";
        }
        return;
    }

    const already = getOrders().some(function (order) {
        return String(order.productId) === String(product.id) &&
            order.buyerEmail === user.email &&
            (order.status === "pending" || order.status === "confirmed");
    });

    if (already) {
        alert("Bạn đã đặt sản phẩm này rồi. Xem trong mục Đơn hàng.");
        window.location.href = "orders.html";
        return;
    }

    const modal = document.getElementById("orderModal");

    if (!modal) return;

    document.getElementById("orderModalTitle").textContent = buyLabel(product.type);
    document.getElementById("orderProductName").textContent = product.name;
    document.getElementById("orderProductPrice").textContent = formatPrice(product.price);

    document.getElementById("orderName").value = user.name || "";
    document.getElementById("orderPhone").value = user.phone || "";
    document.getElementById("orderAddress").value = "";
    document.getElementById("orderNote").value = "";
    document.getElementById("orderMessage").textContent = "";

    modal.classList.add("show");
    document.getElementById("orderAddress").focus();

    const form = document.getElementById("orderForm");

    form.onsubmit = function (event) {

        event.preventDefault();

        const name = document.getElementById("orderName").value.trim();
        const phone = document.getElementById("orderPhone").value.trim();
        const address = document.getElementById("orderAddress").value.trim();
        const note = document.getElementById("orderNote").value.trim();
        const message = document.getElementById("orderMessage");

        if (name.length < 2) {
            message.textContent = "Vui lòng nhập họ tên!";
            return;
        }

        if (!/^[0-9+\s-]{9,15}$/.test(phone)) {
            message.textContent = "Số điện thoại không hợp lệ!";
            return;
        }

        if (address.length < 5) {
            message.textContent = "Vui lòng nhập địa chỉ / nơi nhận hàng!";
            return;
        }

        const orders = getOrders();

        orders.push({
            id: Date.now(),
            productId: product.id,
            productName: product.name,
            productPrice: product.price,
            productImage: product.image || "",
            productImageFallback: product.imageFallback || "",
            productType: product.type || "Mua bán",
            sellerName: product.ownerName || "Người bán",
            sellerEmail: product.ownerEmail || "",
            sellerPhone: product.ownerPhone || "",
            buyerName: name,
            buyerEmail: user.email,
            buyerPhone: phone,
            address: address,
            note: note,
            status: "pending",
            createdAt: new Date().toISOString()
        });

        try {
            saveOrders(orders);
        } catch {
            message.textContent = "Không thể lưu đơn hàng (hết dung lượng lưu trữ).";
            return;
        }

        alert("Đặt hàng thành công! Người bán sẽ xác nhận đơn của bạn.");
        window.location.href = "orders.html";
    };
}

function closeOrderModal() {
    const modal = document.getElementById("orderModal");

    if (modal) modal.classList.remove("show");
}

function initOrderModal() {

    const modal = document.getElementById("orderModal");

    if (!modal) return;

    modal.addEventListener("click", function (event) {
        if (event.target === modal || event.target.closest("[data-close]")) {
            closeOrderModal();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeOrderModal();
    });
}

// ======================================
// 2. TRANG ĐƠN HÀNG
// ======================================

function updateOrder(orderId, status) {

    const orders = getOrders();

    const order = orders.find(function (item) {
        return String(item.id) === String(orderId);
    });

    if (!order) return;

    order.status = status;
    order.updatedAt = new Date().toISOString();

    saveOrders(orders);

    // Hoàn thành đơn mua bán => đánh dấu sản phẩm đã bán
    if (status === "done" && order.productType === "Mua bán") {
        try {
            const products = getProducts();

            products.forEach(function (product) {
                if (String(product.id) === String(order.productId)) {
                    product.sold = true;
                }
            });

            localStorage.setItem("products", JSON.stringify(products));
        } catch (error) {
            console.error(error);
        }
    }
}

function createOrderCard(order, role) {

    const card = orderEl("div", "order-card");

    const img = orderEl("img", "order-image");
    img.alt = order.productName;
    applyProductImage(img, {
        image: order.productImage,
        imageFallback: order.productImageFallback
    });

    const body = orderEl("div", "order-body");

    const top = orderEl("div", "order-top");
    const titleLink = orderEl("a", "order-title", order.productName);
    titleLink.href = "detail.html?id=" + encodeURIComponent(order.productId);

    const st = ORDER_STATUS[order.status] || ORDER_STATUS.pending;
    top.append(titleLink, orderEl("span", "order-status " + st.cls, st.label));

    const price = orderEl("p", "order-price", formatPrice(order.productPrice));

    const meta = orderEl("ul", "order-meta");

    function line(icon, label, value) {
        if (!value) return;

        const li = document.createElement("li");
        const i = document.createElement("i");
        i.className = icon;

        const strong = orderEl("strong", "", label + ": ");
        li.append(i, strong, document.createTextNode(value));
        meta.appendChild(li);
    }

    line("fa-solid fa-hashtag", "Mã đơn", "#" + order.id);
    line("fa-solid fa-repeat", "Hình thức", order.productType);

    if (role === "buy") {
        line("fa-solid fa-user", "Người bán", order.sellerName);
        line("fa-solid fa-phone", "SĐT người bán", order.sellerPhone);
        line("fa-solid fa-location-dot", "Nơi nhận", order.address);
    } else {
        line("fa-solid fa-user", "Người mua", order.buyerName);
        line("fa-solid fa-phone", "SĐT người mua", order.buyerPhone);
        line("fa-solid fa-location-dot", "Nơi nhận", order.address);
    }

    line("fa-regular fa-comment", "Ghi chú", order.note);
    line("fa-regular fa-clock", "Ngày đặt", new Date(order.createdAt).toLocaleString("vi-VN"));

    const actions = orderEl("div", "order-actions");

    function action(text, className, newStatus, confirmText) {
        const btn = orderEl("button", "order-btn " + className, text);
        btn.type = "button";

        btn.addEventListener("click", function () {
            if (confirmText && !confirm(confirmText)) return;

            updateOrder(order.id, newStatus);
            renderOrders();
        });

        actions.appendChild(btn);
    }

    if (role === "buy" && order.status === "pending") {
        action("Hủy đơn", "danger", "cancelled", "Bạn có chắc muốn hủy đơn này?");
    }

    if (role === "sell" && order.status === "pending") {
        action("Xác nhận", "primary", "confirmed");
        action("Từ chối", "danger", "rejected", "Từ chối đơn hàng này?");
    }

    if (role === "sell" && order.status === "confirmed") {
        action("Đánh dấu hoàn thành", "success", "done", "Xác nhận đã giao dịch xong?");
    }

    body.append(top, price, meta);

    if (actions.children.length) body.appendChild(actions);

    card.append(img, body);

    return card;
}

let currentOrderTab = "buy";

function renderOrders() {

    const list = document.getElementById("orderList");

    if (!list) return;

    const user = orderUser();

    const orders = getOrders().slice().reverse();

    const buyOrders = orders.filter(function (o) { return o.buyerEmail === user.email; });
    const sellOrders = orders.filter(function (o) { return o.sellerEmail === user.email; });

    document.getElementById("buyCount").textContent = buyOrders.length;
    document.getElementById("sellCount").textContent = sellOrders.length;

    const shown = currentOrderTab === "buy" ? buyOrders : sellOrders;

    list.innerHTML = "";

    shown.forEach(function (order) {
        list.appendChild(createOrderCard(order, currentOrderTab));
    });

    const empty = document.getElementById("orderEmpty");

    empty.style.display = shown.length ? "none" : "block";

    document.getElementById("orderEmptyText").textContent =
        currentOrderTab === "buy"
            ? "Bạn chưa đặt đơn nào."
            : "Chưa có ai đặt mua sản phẩm của bạn.";

    document.querySelectorAll(".order-tab").forEach(function (tab) {
        tab.classList.toggle("active", tab.dataset.tab === currentOrderTab);
    });
}

function initOrdersPage() {

    if (!document.getElementById("orderList")) return;

    if (!orderUser()) {
        alert("Vui lòng đăng nhập để xem đơn hàng!");
        window.location.href = "login.html";
        return;
    }

    document.querySelectorAll(".order-tab").forEach(function (tab) {
        tab.addEventListener("click", function () {
            currentOrderTab = tab.dataset.tab;
            renderOrders();
        });
    });

    renderOrders();
}

document.addEventListener("DOMContentLoaded", function () {
    initOrderModal();
    initOrdersPage();
});
