// ================================
// 1. MENU MOBILE
// ================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("show");

        const icon = menuToggle.querySelector("i");

        if (navLinks.classList.contains("show")) {
            icon.classList.replace("fa-bars", "fa-xmark");
        } else {
            icon.classList.replace("fa-xmark", "fa-bars");
        }
    });
}


// ================================
// 2. TÌM KIẾM SẢN PHẨM
// ================================

const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

function searchProducts() {
    const keyword = searchInput.value.trim();

    if (keyword === "") {
        alert("Vui lòng nhập tên sản phẩm cần tìm!");
        searchInput.focus();
        return;
    }

    // Chuyển sang trang sản phẩm và gửi từ khóa tìm kiếm
    window.location.href =
        "products.html?q=" + encodeURIComponent(keyword);
}

if (searchButton && searchInput) {
    searchButton.addEventListener("click", searchProducts);

    // Nhấn Enter để tìm kiếm
    searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            searchProducts();
        }
    });
}


// ================================
// 3. LẤY DỮ LIỆU LOCALSTORAGE
// ================================

function getProducts() {
    try {
        const data = localStorage.getItem("products");

        if (!data) {
            return [];
        }

        const products = JSON.parse(data);

        return Array.isArray(products) ? products : [];

    } catch (error) {
        console.error("Lỗi đọc dữ liệu sản phẩm:", error);
        return [];
    }
}


// ================================
// 4. ĐỊNH DẠNG GIÁ TIỀN
// ================================

function formatPrice(price) {
    const number = Number(price);

    if (!Number.isFinite(number)) {
        return "Liên hệ";
    }

    return number.toLocaleString("vi-VN") + " đ";
}


// ================================
// 5. HIỂN THỊ SẢN PHẨM NỔI BẬT
// ================================

function displayFeaturedProducts() {

    const productContainer =
        document.getElementById("featuredProducts");

    const emptyMessage =
        document.getElementById("emptyMessage");

    if (!productContainer) {
        return;
    }

    // Lấy danh sách sản phẩm
    const products = getProducts();

    // Lấy tối đa 4 sản phẩm mới nhất
    const featuredProducts = products.slice(-4).reverse();

    productContainer.innerHTML = "";

    // Nếu chưa có sản phẩm
    if (featuredProducts.length === 0) {

        if (emptyMessage) {
            emptyMessage.style.display = "block";
        }

        return;
    }

    if (emptyMessage) {
        emptyMessage.style.display = "none";
    }

    // Duyệt danh sách sản phẩm
    featuredProducts.forEach(function (product) {

        const card = document.createElement("div");
        card.className = "product-card";

        // Hỗ trợ một số tên thuộc tính phổ biến
        const productName =
            product.name || product.title || "Sản phẩm";

        const productImage =
            product.image || product.imageUrl || "";

        const productCategory =
            product.category || "Khác";

        const productType =
            product.type || product.method || "Mua bán";

        const productPrice = formatPrice(product.price);

        // Đường dẫn ảnh mặc định
        const image = document.createElement("img");
        image.className = "product-image";
        image.alt = productName;

        const validImage = /^(https?:\/\/|images\/)/i.test(productImage);

        image.src = validImage
            ? productImage
            : "https://placehold.co/400x300/eaf4ff/2878d0?text=UniMarket";

        image.onerror = function () {
            this.src =
                "https://placehold.co/400x300/eaf4ff/2878d0?text=UniMarket";
        };

        // Phần thông tin sản phẩm
        const info = document.createElement("div");
        info.className = "product-info";

        const name = document.createElement("h3");
        name.textContent = productName;

        const price = document.createElement("p");
        price.className = "product-price";
        price.textContent = productPrice;

        const category = document.createElement("span");
        category.className = "product-category";
        category.textContent = productCategory;

        const type = document.createElement("p");
        type.className = "product-type";
        type.textContent = "Hình thức: " + productType;

        // Nút xem chi tiết
        const detailButton = document.createElement("a");
        detailButton.className = "product-detail-btn";
        detailButton.textContent = "Xem chi tiết";

        if (product.id !== undefined && product.id !== null) {
            detailButton.href =
                "detail.html?id=" + encodeURIComponent(product.id);
        } else {
            detailButton.href = "products.html";
        }

        // Ghép các thành phần
        info.appendChild(name);
        info.appendChild(price);
        info.appendChild(category);
        info.appendChild(type);
        info.appendChild(detailButton);

        card.appendChild(image);
        card.appendChild(info);

        productContainer.appendChild(card);
    });
}


// ================================
// 6. KHỞI CHẠY TRANG CHỦ
// ================================

document.addEventListener("DOMContentLoaded", function () {

    displayFeaturedProducts();

});
