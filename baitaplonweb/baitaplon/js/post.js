
// ======================================
// POST.JS - ĐĂNG SẢN PHẨM
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("postForm");

    if (!form) return;

    const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "null"
    );

    if (!currentUser) {
        alert("Bạn cần đăng nhập trước khi đăng sản phẩm!");
        window.location.href = "login.html";
        return;
    }

    const imageInput = document.getElementById("productImage");
    const imagePreview = document.getElementById("imagePreview");

    let selectedImage = "";

    // XEM TRƯỚC ẢNH
    imageInput.addEventListener("change", function () {

        const file = this.files[0];

        if (!file) {
            selectedImage = "";
            imagePreview.style.display = "none";
            return;
        }

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.type)) {
            alert("Chỉ chấp nhận ảnh JPG, PNG hoặc WEBP!");
            this.value = "";
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            alert("Ảnh không được vượt quá 2MB!");
            this.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = function (event) {

            selectedImage = event.target.result;

            imagePreview.src = selectedImage;
            imagePreview.style.display = "block";
        };

        reader.readAsDataURL(file);

    });

    // LƯU SẢN PHẨM
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("productName").value.trim();
        const category = document.getElementById("productCategory").value;
        const type = document.getElementById("productType").value;
        const price = Number(document.getElementById("productPrice").value);
        const location = document.getElementById("productLocation").value.trim();
        const description = document.getElementById("productDescription").value.trim();

        if (!name || !category || !type || !location || !description) {
            alert("Vui lòng nhập đầy đủ thông tin!");
            return;
        }

        if (!Number.isFinite(price) || price < 0) {
            alert("Giá sản phẩm không hợp lệ!");
            return;
        }

        let products = [];

        try {
            products = JSON.parse(localStorage.getItem("products") || "[]");

            if (!Array.isArray(products)) products = [];
        } catch {
            products = [];
        }

        const newProduct = {
            id: Date.now(),
            name: name,
            category: category,
            type: type,
            price: price,
            location: location,
            description: description,
            image: selectedImage,
            ownerId: currentUser.id,
            ownerName: currentUser.name,
            ownerEmail: currentUser.email,
            ownerPhone: currentUser.phone || "",
            createdAt: new Date().toISOString()
        };

        products.push(newProduct);

        try {
            localStorage.setItem("products", JSON.stringify(products));
        } catch (error) {
            alert("Không thể lưu sản phẩm. Có thể dung lượng lưu trữ đã đầy. Hãy thử ảnh nhỏ hơn!");
            return;
        }

        alert("Đăng sản phẩm thành công!");

        window.location.href = "my-products.html";

    });

});
