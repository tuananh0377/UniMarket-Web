// ======================================
// MAIN.JS - CHỨC NĂNG CHUNG CHO MỌI TRANG
// ======================================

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
// 2. TÌM KIẾM SẢN PHẨM (TRANG CHỦ)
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

    window.location.href =
        "products.html?q=" + encodeURIComponent(keyword);
}

if (searchButton && searchInput) {
    searchButton.addEventListener("click", searchProducts);

    searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            searchProducts();
        }
    });
}


// ================================
// 3. HEADER: HIỂN THỊ TRẠNG THÁI ĐĂNG NHẬP
// ================================

function initHeaderAuth() {

    const box = document.querySelector(".auth-buttons");

    if (!box) return;

    let user = null;

    try {
        user = JSON.parse(localStorage.getItem("currentUser"));
    } catch {
        user = null;
    }

    if (!user || !user.name) return;

    box.innerHTML = "";

    const chip = document.createElement("a");
    chip.href = "profile.html";
    chip.className = "user-chip";
    chip.title = "Thông tin cá nhân";

    const avatar = document.createElement("span");
    avatar.className = "avatar-dot";
    avatar.textContent = user.name.trim().charAt(0).toUpperCase();

    const name = document.createElement("span");
    name.className = "user-name";
    name.textContent = user.name;

    chip.append(avatar, name);

    const logout = document.createElement("button");
    logout.type = "button";
    logout.className = "btn-logout-mini";
    logout.title = "Đăng xuất";
    logout.setAttribute("aria-label", "Đăng xuất");
    logout.innerHTML = '<i class="fa-solid fa-right-from-bracket"></i>';

    logout.addEventListener("click", function () {
        if (!confirm("Bạn có chắc chắn muốn đăng xuất?")) return;

        localStorage.removeItem("currentUser");
        window.location.href = "login.html";
    });

    box.append(chip, logout);
}


// ================================
// 4. FORM LIÊN HỆ
// ================================

function initContactForm() {

    const contactForm = document.getElementById("contactForm");

    if (!contactForm) return;

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value.trim();
        const content = document.getElementById("contactContent").value.trim();

        if (!name || !email || !subject || !content) {
            alert("Vui lòng điền đầy đủ thông tin!");
            return;
        }

        let messages = [];

        try {
            messages = JSON.parse(localStorage.getItem("messages") || "[]");

            if (!Array.isArray(messages)) messages = [];
        } catch {
            messages = [];
        }

        messages.push({
            id: Date.now(),
            name: name,
            email: email,
            subject: subject,
            content: content,
            createdAt: new Date().toISOString()
        });

        localStorage.setItem("messages", JSON.stringify(messages));

        const result = document.getElementById("contactMessage");

        result.textContent = "Gửi thông tin thành công! Chúng tôi sẽ phản hồi sớm.";
        result.style.color = "#27ae60";

        contactForm.reset();
    });
}


// ================================
// 5. KHỞI CHẠY
// ================================

document.addEventListener("DOMContentLoaded", function () {

    initHeaderAuth();
    initContactForm();

});
