
// ======================================
// ACCOUNT.JS - QUẢN LÝ TÀI KHOẢN
// ======================================

function getUsers() {
    try {
        const data = JSON.parse(localStorage.getItem("users") || "[]");
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

function getLoggedUser() {
    try {
        return JSON.parse(localStorage.getItem("currentUser"));
    } catch {
        return null;
    }
}

function showMessage(elementId, message, success = false) {

    const element = document.getElementById(elementId);

    if (!element) return;

    element.textContent = message;
    element.style.color = success ? "#27ae60" : "#e74c3c";
}

// ======================================
// 1. ĐĂNG KÝ
// ======================================

function initRegister() {

    const form = document.getElementById("registerForm");

    if (!form) return;

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("registerName").value.trim();
        const email = document.getElementById("registerEmail").value.trim().toLowerCase();
        const phone = document.getElementById("registerPhone").value.trim();
        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (name.length < 2) {
            showMessage("registerMessage", "Vui lòng nhập họ tên hợp lệ!");
            return;
        }

        if (!/^\S+@\S+\.\S+$/.test(email)) {
            showMessage("registerMessage", "Email không hợp lệ!");
            return;
        }

        if (!/^[0-9+\s-]{9,15}$/.test(phone)) {
            showMessage("registerMessage", "Số điện thoại không hợp lệ!");
            return;
        }

        if (password.length < 6) {
            showMessage("registerMessage", "Mật khẩu phải có ít nhất 6 ký tự!");
            return;
        }

        if (password !== confirmPassword) {
            showMessage("registerMessage", "Mật khẩu xác nhận không khớp!");
            return;
        }

        const users = getUsers();

        const exists = users.some(function (user) {
            return user.email === email;
        });

        if (exists) {
            showMessage("registerMessage", "Email này đã được đăng ký!");
            return;
        }

        const newUser = {
            id: Date.now(),
            name: name,
            email: email,
            phone: phone,
            password: password
        };

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        showMessage(
            "registerMessage",
            "Đăng ký thành công! Đang chuyển đến trang đăng nhập...",
            true
        );

        form.reset();

        setTimeout(function () {
            window.location.href = "login.html";
        }, 1000);

    });
}

// ======================================
// 2. ĐĂNG NHẬP
// ======================================

function initLogin() {

    const form = document.getElementById("loginForm");

    if (!form) return;

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail")
            .value.trim().toLowerCase();

        const password = document.getElementById("loginPassword").value;

        const users = getUsers();

        const user = users.find(function (item) {
            return item.email === email && item.password === password;
        });

        if (!user) {
            showMessage("loginMessage", "Email hoặc mật khẩu không chính xác!");
            return;
        }

        const currentUser = {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone
        };

        localStorage.setItem(
            "currentUser",
            JSON.stringify(currentUser)
        );

        showMessage("loginMessage", "Đăng nhập thành công!", true);

        setTimeout(function () {
            window.location.href = "index.html";
        }, 700);

    });
}

// ======================================
// 3. THÔNG TIN CÁ NHÂN
// ======================================

function initProfile() {

    const form = document.getElementById("profileForm");

    if (!form) return;

    const user = getLoggedUser();

    if (!user) {
        alert("Bạn cần đăng nhập để xem thông tin cá nhân!");
        window.location.href = "login.html";
        return;
    }

    document.getElementById("profileName").textContent = user.name;
    document.getElementById("profileEmail").textContent = user.email;

    // Thống kê: số tin đã đăng + ngày tham gia
    let products = [];

    try {
        products = JSON.parse(localStorage.getItem("products") || "[]");
        if (!Array.isArray(products)) products = [];
    } catch {
        products = [];
    }

    const countBox = document.getElementById("profileProductCount");

    if (countBox) {
        countBox.textContent = products.filter(function (item) {
            return item.ownerEmail === user.email;
        }).length;
    }

    const joinedBox = document.getElementById("profileJoined");

    if (joinedBox) {
        const joined = new Date(Number(user.id));

        joinedBox.textContent = isNaN(joined)
            ? "-"
            : joined.toLocaleDateString("vi-VN");
    }

    document.getElementById("profileFullName").value = user.name;
    document.getElementById("profilePhone").value = user.phone || "";
    document.getElementById("profileEmailInput").value = user.email;

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("profileFullName").value.trim();
        const phone = document.getElementById("profilePhone").value.trim();

        if (name.length < 2 || !/^[0-9+\s-]{9,15}$/.test(phone)) {
            showMessage("profileMessage", "Vui lòng nhập thông tin hợp lệ!");
            return;
        }

        const users = getUsers();

        const index = users.findIndex(function (item) {
            return item.email === user.email;
        });

        if (index === -1) return;

        users[index].name = name;
        users[index].phone = phone;

        const updatedUser = {
            id: users[index].id,
            name: name,
            email: user.email,
            phone: phone
        };

        localStorage.setItem("users", JSON.stringify(users));
        localStorage.setItem("currentUser", JSON.stringify(updatedUser));

        document.getElementById("profileName").textContent = name;

        showMessage("profileMessage", "Cập nhật thành công!", true);

    });

    const logoutButton = document.getElementById("logoutButton");

    if (logoutButton) {
        logoutButton.addEventListener("click", function () {

            if (!confirm("Bạn có chắc chắn muốn đăng xuất?")) return;

            localStorage.removeItem("currentUser");

            window.location.href = "login.html";
        });
    }
}

// ======================================
// 4. KHỞI CHẠY
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    initRegister();
    initLogin();
    initProfile();

});
