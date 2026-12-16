
// ======================================
// PRODUCTS.JS - QUẢN LÝ SẢN PHẨM
// ======================================

function getProducts() {
    try {
        const data = JSON.parse(localStorage.getItem("products") || "[]");
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

function getCurrentUser() {
    try {
        return JSON.parse(localStorage.getItem("currentUser"));
    } catch {
        return null;
    }
}

function formatPrice(price) {
    const number = Number(price);

    if (!Number.isFinite(number)) return "Liên hệ";

    if (number === 0) return "Thỏa thuận";

    return number.toLocaleString("vi-VN") + " đ";
}

const PLACEHOLDER_IMAGE =
    "https://placehold.co/400x300/eaf4ff/2878d0?text=UniMarket";

function getProductImage(product) {
    const image = product.image || product.imageUrl || "";

    if (/^data:image\/(png|jpeg|webp);base64,/i.test(image)) {
        return image;
    }

    if (/^https?:\/\//i.test(image)) {
        return image;
    }

    // Ảnh nằm trong thư mục image/ hoặc images/ của dự án
    if (/^images?\/[a-zA-Z0-9._/-]+$/i.test(image)) {
        return image;
    }

    return PLACEHOLDER_IMAGE;
}

function makeSoldTag() {
    const tag = document.createElement("span");
    tag.className = "sold-tag";
    tag.textContent = "Đã bán";
    return tag;
}

// Gắn ảnh cho thẻ <img>: nếu URL ảnh sản phẩm lỗi, dùng placeholder chung.
function applyProductImage(img, product, placeholder) {
    img.src = getProductImage(product);
    img.onerror = function () {
        this.onerror = null;
        this.src = placeholder || PLACEHOLDER_IMAGE;
    };
}

function getBadgeClass(type) {
    if (type === "Cho thuê") return "badge-rent";
    if (type === "Trao đổi") return "badge-swap";
    return "badge-sale";
}

// Tạo thẻ sản phẩm
function createProductCard(product, showDelete = false) {

    const detailUrl = "detail.html?id=" + encodeURIComponent(product.id);

    const card = document.createElement("div");
    card.className = "product-card";

    // Ảnh + nhãn hình thức
    const thumb = document.createElement("a");
    thumb.className = "product-thumb";
    thumb.href = detailUrl;

    const image = document.createElement("img");
    image.className = "product-image";
    image.alt = product.name || "Sản phẩm";
    image.loading = "lazy";
    applyProductImage(image, product);

    const badge = document.createElement("span");
    badge.className = "product-badge " + getBadgeClass(product.type);
    badge.textContent = product.type || "Mua bán";

    thumb.append(image, badge);

    if (product.sold) {
        card.classList.add("is-sold");
        thumb.appendChild(makeSoldTag());
    }

    // Thông tin
    const info = document.createElement("div");
    info.className = "product-info";

    const category = document.createElement("span");
    category.className = "product-category";
    category.textContent = product.category || "Khác";

    const name = document.createElement("h3");
    const nameLink = document.createElement("a");
    nameLink.href = detailUrl;
    nameLink.textContent = product.name || "Sản phẩm";
    name.appendChild(nameLink);

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = formatPrice(product.price);

    const meta = document.createElement("p");
    meta.className = "product-meta";
    meta.innerHTML = '<i class="fa-solid fa-location-dot"></i>';
    meta.appendChild(document.createTextNode(product.location || "Chưa cập nhật"));

    const detail = document.createElement("a");
    detail.className = "product-detail-btn";
    detail.href = detailUrl;
    detail.textContent = "Xem chi tiết";

    info.append(category, name, price, meta, detail);

    if (showDelete) {
        const deleteButton = document.createElement("button");
        deleteButton.className = "btn-delete";
        deleteButton.type = "button";
        deleteButton.innerHTML = '<i class="fa-solid fa-trash"></i> Xóa tin đăng';

        deleteButton.addEventListener("click", function () {
            deleteProduct(product.id);
        });

        info.appendChild(deleteButton);
    }

    card.append(thumb, info);

    return card;
}

// ======================================
// 0. TRANG CHỦ: SẢN PHẨM NỔI BẬT
// ======================================

function initFeaturedProducts() {

    const container = document.getElementById("featuredProducts");

    if (!container) return;

    const empty = document.getElementById("emptyMessage");

    // 4 sản phẩm mới nhất
    const featured = getProducts().slice(-4).reverse();

    container.innerHTML = "";

    featured.forEach(function (product) {
        container.appendChild(createProductCard(product));
    });

    if (empty) {
        empty.style.display = featured.length ? "none" : "block";
    }
}

// ======================================
// 1. TRANG DANH SÁCH SẢN PHẨM
// ======================================

function initProductsPage() {

    const list = document.getElementById("productList");

    if (!list) return;

    const search = document.getElementById("productSearch");
    const category = document.getElementById("categoryFilter");
    const type = document.getElementById("typeFilter");
    const sort = document.getElementById("sortFilter");

    const count = document.getElementById("productCount");
    const empty = document.getElementById("productEmpty");

    const params = new URLSearchParams(window.location.search);

    search.value = params.get("q") || "";
    category.value = params.get("category") || "";

    function render() {

        let products = getProducts();

        const keyword = search.value.trim().toLowerCase();

        products = products.filter(function (product) {

            const name = (product.name || "").toLowerCase();
            const description = (product.description || "").toLowerCase();

            const matchKeyword =
                !keyword ||
                name.includes(keyword) ||
                description.includes(keyword);

            const matchCategory =
                !category.value ||
                product.category === category.value;

            const matchType =
                !type.value ||
                product.type === type.value;

            return matchKeyword && matchCategory && matchType;
        });

        if (sort.value === "price-asc") {
            products.sort((a, b) => Number(a.price) - Number(b.price));
        }

        if (sort.value === "price-desc") {
            products.sort((a, b) => Number(b.price) - Number(a.price));
        }

        if (sort.value === "newest") {
            products.reverse();
        }

        list.innerHTML = "";

        products.forEach(function (product) {
            list.appendChild(createProductCard(product));
        });

        count.textContent = products.length + " sản phẩm";

        empty.style.display = products.length ? "none" : "block";
    }

    document.getElementById("filterSearchBtn")
        .addEventListener("click", render);

    search.addEventListener("keydown", function (event) {
        if (event.key === "Enter") render();
    });

    category.addEventListener("change", render);
    type.addEventListener("change", render);
    sort.addEventListener("change", render);

    render();
}

// ======================================
// 2. TRANG CHI TIẾT SẢN PHẨM
// ======================================

function makeEl(tag, className, text) {
    const node = document.createElement(tag);

    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;

    return node;
}

function makeMetaItem(iconClass, label, value) {
    const li = document.createElement("li");

    const icon = document.createElement("i");
    icon.className = iconClass;

    const text = document.createElement("span");
    const strong = document.createElement("strong");
    strong.textContent = label + ": ";

    text.append(strong, document.createTextNode(value));
    li.append(icon, text);

    return li;
}

function initDetailPage() {

    const container = document.getElementById("productDetail");

    if (!container) return;

    const id = new URLSearchParams(window.location.search).get("id");

    const products = getProducts();

    const product = products.find(function (item) {
        return String(item.id) === String(id);
    });

    if (!product) {
        container.style.display = "none";
        document.getElementById("detailNotFound").style.display = "block";
        return;
    }

    document.title = (product.name || "Chi tiết") + " - UniMarket";

    container.innerHTML = "";

    const image = makeEl("img", "detail-image");
    image.alt = product.name;
    applyProductImage(image, product, PLACEHOLDER_IMAGE.replace("400x300", "600x450"));

    const info = makeEl("div", "detail-info");

    // Nhãn
    const badges = makeEl("div", "detail-badges");
    badges.append(
        makeEl("span", "product-badge " + getBadgeClass(product.type), product.type || "Mua bán"),
        makeEl("span", "product-category", product.category || "Khác")
    );

    const title = makeEl("h2", "", product.name);
    const price = makeEl("p", "detail-price", formatPrice(product.price));

    // Thông tin nhanh
    const meta = makeEl("ul", "detail-meta");
    meta.append(
        makeMetaItem("fa-solid fa-tag", "Danh mục", product.category || "Khác"),
        makeMetaItem("fa-solid fa-repeat", "Hình thức", product.type || "Mua bán"),
        makeMetaItem("fa-solid fa-location-dot", "Địa điểm", product.location || "Chưa cập nhật")
    );

    if (product.createdAt) {
        const date = new Date(product.createdAt);

        if (!isNaN(date)) {
            meta.appendChild(makeMetaItem(
                "fa-regular fa-calendar",
                "Ngày đăng",
                date.toLocaleDateString("vi-VN")
            ));
        }
    }

    const descriptionTitle = makeEl("h3", "", "Mô tả sản phẩm");
    const description = makeEl("p", "detail-description", product.description || "Chưa có mô tả.");

    // Người bán
    const seller = makeEl("div", "seller-box");

    const sellerName = product.ownerName || "Người dùng";

    const sellerHead = makeEl("div", "seller-head");
    const sellerText = makeEl("div");
    sellerText.append(
        makeEl("h3", "", sellerName),
        makeEl("small", "", "Người bán trên UniMarket")
    );
    sellerHead.append(
        makeEl("div", "seller-avatar", sellerName.trim().charAt(0).toUpperCase()),
        sellerText
    );

    const sellerMeta = makeEl("ul", "detail-meta");
    sellerMeta.append(
        makeMetaItem("fa-solid fa-phone", "Điện thoại", product.ownerPhone || "Chưa cập nhật"),
        makeMetaItem("fa-solid fa-envelope", "Email", product.ownerEmail || "Chưa cập nhật")
    );

    seller.append(sellerHead, sellerMeta);

    const actions = makeEl("div", "seller-actions");

    if (product.ownerPhone) {
        const call = makeEl("a", "btn-call");
        call.href = "tel:" + String(product.ownerPhone).replace(/[^0-9+]/g, "");
        call.innerHTML = '<i class="fa-solid fa-phone"></i> Gọi ngay';
        actions.appendChild(call);
    }

    if (product.ownerEmail) {
        const mail = makeEl("a", "btn-mail");
        mail.href = "mailto:" + encodeURIComponent(product.ownerEmail) +
            "?subject=" + encodeURIComponent("Hỏi mua: " + product.name);
        mail.innerHTML = '<i class="fa-solid fa-envelope"></i> Gửi email';
        actions.appendChild(mail);
    }

    if (actions.children.length) seller.appendChild(actions);

    const buyPanel = typeof createBuyPanel === "function"
        ? createBuyPanel(product)
        : document.createDocumentFragment();

    info.append(badges, title, price, buyPanel, meta, descriptionTitle, description, seller);

    container.append(image, info);

    // Sản phẩm tương tự
    const relatedBox = document.getElementById("relatedProducts");
    const relatedSection = document.getElementById("relatedSection");

    if (relatedBox && relatedSection) {

        const related = products
            .filter(function (item) {
                return String(item.id) !== String(product.id) &&
                    item.category === product.category;
            })
            .slice(-4)
            .reverse();

        // Thiếu thì bổ sung bằng sản phẩm mới nhất khác
        if (related.length < 4) {
            products.slice().reverse().forEach(function (item) {
                if (related.length >= 4) return;
                if (String(item.id) === String(product.id)) return;
                if (related.indexOf(item) !== -1) return;
                related.push(item);
            });
        }

        related.forEach(function (item) {
            relatedBox.appendChild(createProductCard(item));
        });

        relatedSection.style.display = related.length ? "block" : "none";
    }
}

// ======================================
// 3. TRANG TIN CỦA TÔI
// ======================================

function initMyProductsPage() {

    const list = document.getElementById("myProductList");

    if (!list) return;

    const user = getCurrentUser();

    if (!user) {
        alert("Vui lòng đăng nhập để xem tin đăng!");
        window.location.href = "login.html";
        return;
    }

    function render() {

        const products = getProducts().filter(function (product) {
            return product.ownerEmail === user.email;
        });

        list.innerHTML = "";

        products.forEach(function (product) {
            list.appendChild(createProductCard(product, true));
        });

        document.getElementById("myProductCount").textContent =
            products.length + " sản phẩm";

        document.getElementById("myProductEmpty").style.display =
            products.length ? "none" : "block";
    }

    window.deleteProduct = function (id) {

        if (!confirm("Bạn có chắc chắn muốn xóa tin đăng này?")) {
            return;
        }

        const products = getProducts().filter(function (product) {
            return String(product.id) !== String(id) ||
                product.ownerEmail !== user.email;
        });

        localStorage.setItem("products", JSON.stringify(products));

        alert("Đã xóa tin đăng thành công!");

        render();
    };

    render();
}

// ======================================
// 4. KHỞI CHẠY
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    initFeaturedProducts();
    initProductsPage();
    initDetailPage();
    initMyProductsPage();

});
