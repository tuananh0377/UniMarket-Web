// ======================================
// SAMPLE-DATA.JS - SẢN PHẨM MẪU
// Tự động thêm vào localStorage ở lần truy cập đầu tiên.
// Muốn thêm sản phẩm mẫu mới: thêm một object vào mảng bên dưới.
// (Muốn nạp lại dữ liệu mẫu: xóa key "products" trong localStorage.)
// ======================================

const SAMPLE_OWNERS = {
    minh: { name: "Nguyễn Văn Minh", email: "minh@unimarket.vn", phone: "0901234567" },
    lan: { name: "Trần Thị Lan", email: "lan@unimarket.vn", phone: "0912345678" },
    huy: { name: "Lê Quang Huy", email: "huy@unimarket.vn", phone: "0987654321" }
};

function sampleProduct(id, owner, data) {
    const o = SAMPLE_OWNERS[owner];

    return Object.assign({
        id: id,
        ownerId: "sample-" + owner,
        ownerName: o.name,
        ownerEmail: o.email,
        ownerPhone: o.phone,
        createdAt: new Date(Date.UTC(2026, 10, id)).toISOString()
    }, data);
}

// Sản phẩm xếp từ cũ đến mới (4 sản phẩm cuối sẽ hiện ở "Nổi bật")
const SAMPLE_PRODUCTS = [
    sampleProduct(1, "huy", {
        name: "Guitar acoustic Yamaha F310",
        category: "Khác", type: "Mua bán", price: 1900000,
        location: "Đà Nẵng", image: "",
        description: "Đàn guitar acoustic Yamaha F310 dùng được 1 năm, âm thanh tốt, không nứt vỡ.\nTặng kèm bao đàn, capo và 2 bộ dây dự phòng."
    }),
    sampleProduct(2, "lan", {
        name: "Giáo trình Giải tích 1 (bản in)",
        category: "Sách", type: "Mua bán", price: 45000,
        location: "Hà Nội", image: "",
        description: "Giáo trình Giải tích 1 còn mới 90%, có ghi chú bút chì ở một số trang, rất tiện để ôn thi."
    }),
    sampleProduct(3, "minh", {
        name: "Máy tính Casio fx-580VN X",
        category: "Đồ dùng học tập", type: "Mua bán", price: 350000,
        location: "TP. Hồ Chí Minh", image: "",
        description: "Máy tính Casio fx-580VN X chính hãng, hoạt động tốt, còn hộp và hướng dẫn sử dụng. Được phép mang vào phòng thi."
    }),
    sampleProduct(4, "lan", {
        name: "Đèn học LED chống cận, 3 chế độ sáng",
        category: "Đồ dùng học tập", type: "Mua bán", price: 120000,
        location: "Hà Nội", image: "",
        description: "Đèn học LED để bàn, 3 chế độ ánh sáng, sạc USB. Dùng khoảng 6 tháng, còn rất mới."
    }),
    sampleProduct(5, "huy", {
        name: "Quạt mini để bàn sạc pin",
        category: "Đồ gia dụng", type: "Mua bán", price: 90000,
        location: "Đà Nẵng", image: "",
        description: "Quạt mini 3 tốc độ, pin dùng được 6–8 giờ, rất hợp cho phòng trọ và ký túc xá."
    }),
    sampleProduct(6, "minh", {
        name: "Áo khoác jeans unisex size M",
        category: "Thời trang", type: "Mua bán", price: 130000,
        location: "TP. Hồ Chí Minh", image: "",
        description: "Áo khoác jeans form rộng, mặc 2–3 lần, không phai màu, không sờn. Pass lại vì không còn vừa."
    }),
    sampleProduct(7, "lan", {
        name: "Bộ sách IELTS Cambridge 15–18",
        category: "Sách", type: "Mua bán", price: 180000,
        location: "Hà Nội", image: "",
        description: "Trọn bộ 4 cuốn kèm đáp án, chưa viết vào sách. Phù hợp bạn đang ôn luyện IELTS."
    }),
    sampleProduct(8, "huy", {
        name: "Xe đạp thể thao cho thuê theo tháng",
        category: "Khác", type: "Cho thuê", price: 150000,
        location: "Đà Nẵng", image: "",
        description: "Xe đạp thể thao 21 tốc độ, cho thuê theo tháng (150.000 đ/tháng), có khóa và đèn. Đặt cọc 500.000 đ."
    }),
    sampleProduct(9, "minh", {
        name: "Nồi cơm điện mini 1L cho thuê",
        category: "Đồ gia dụng", type: "Cho thuê", price: 30000,
        location: "TP. Hồ Chí Minh", image: "",
        description: "Nồi cơm điện mini 1L, tiện cho ký túc xá. Cho thuê theo tháng (30.000 đ/tháng), có thể thuê theo học kỳ."
    }),
    sampleProduct(10, "huy", {
        name: "Bàn phím cơ Blue Switch, đổi lấy chuột gaming",
        category: "Điện tử", type: "Trao đổi", price: 0,
        location: "Đà Nẵng", image: "",
        description: "Bàn phím cơ full-size, LED, blue switch. Muốn trao đổi lấy chuột gaming không dây hoặc tai nghe có mic."
    }),
    sampleProduct(11, "lan", {
        name: "Balo laptop chống nước 15.6 inch",
        category: "Thời trang", type: "Mua bán", price: 150000,
        location: "Hà Nội", image: "",
        description: "Balo nhiều ngăn, có ngăn chống sốc cho laptop 15.6 inch, vải chống nước, khóa kéo chắc chắn."
    }),
    sampleProduct(12, "minh", {
        name: "Tai nghe Bluetooth Sony WH-CH510",
        category: "Điện tử", type: "Mua bán", price: 450000,
        location: "TP. Hồ Chí Minh", image: "",
        description: "Tai nghe Bluetooth Sony, pin 35 giờ, âm bass tốt, còn bảo hành 4 tháng."
    }),
    sampleProduct(13, "huy", {
        name: "iPhone 11 64GB, pin 87%",
        category: "Điện tử", type: "Mua bán", price: 6200000,
        location: "Đà Nẵng", image: "",
        description: "iPhone 11 64GB bản quốc tế, pin 87%, màn hình đẹp, không trầy xước. Đầy đủ phụ kiện, có thể xem máy trực tiếp."
    }),
    sampleProduct(14, "minh", {
        name: "Laptop Dell Inspiron 15 (i5, 8GB RAM, SSD 256GB)",
        category: "Điện tử", type: "Mua bán", price: 7500000,
        location: "Hà Nội", image: "",
        description: "Laptop Dell Inspiron 15 Core i5, RAM 8GB, SSD 256GB, pin dùng được khoảng 3 giờ. Máy chạy mượt, phù hợp học tập và lập trình.\nBao test 7 ngày, tặng kèm chuột và balo."
    })
    ,
    sampleProduct(15, "lan", {
        name: "Sách Kinh tế vi mô (giáo trình)",
        category: "Sách", type: "Mua bán", price: 60000,
        location: "Hà Nội", image: "",
        description: "Giáo trình Kinh tế vi mô còn mới 85%, có đánh dấu những phần quan trọng."
    }),
    sampleProduct(16, "huy", {
        name: "Sách Lập trình C++ cơ bản",
        category: "Sách", type: "Mua bán", price: 70000,
        location: "Đà Nẵng", image: "",
        description: "Sách C++ cho người mới bắt đầu, nhiều bài tập có lời giải, không rách hay mất trang."
    }),
    sampleProduct(17, "minh", {
        name: "Chuột không dây Logitech M331",
        category: "Điện tử", type: "Mua bán", price: 220000,
        location: "TP. Hồ Chí Minh", image: "",
        description: "Chuột không dây click êm, pin dùng được cả năm, còn bảo hành 3 tháng."
    }),
    sampleProduct(18, "lan", {
        name: "Sạc dự phòng 10.000mAh sạc nhanh",
        category: "Điện tử", type: "Mua bán", price: 180000,
        location: "Hà Nội", image: "",
        description: "Sạc dự phòng 10.000mAh, 2 cổng ra, sạc nhanh 18W. Dùng 8 tháng, pin vẫn tốt."
    }),
    sampleProduct(19, "huy", {
        name: "Bộ bút máy kèm sổ tay bìa da",
        category: "Đồ dùng học tập", type: "Mua bán", price: 85000,
        location: "Đà Nẵng", image: "",
        description: "Bút máy ngòi nhỏ viết rất mượt, kèm sổ tay bìa da 200 trang và 5 ống mực."
    }),
    sampleProduct(20, "minh", {
        name: "Giày sneaker trắng size 41",
        category: "Thời trang", type: "Mua bán", price: 250000,
        location: "TP. Hồ Chí Minh", image: "",
        description: "Giày sneaker trắng mang vài lần, đế còn nguyên, đã vệ sinh sạch sẽ."
    }),
    sampleProduct(21, "lan", {
        name: "Áo dài cho thuê chụp kỷ yếu",
        category: "Thời trang", type: "Cho thuê", price: 100000,
        location: "Hà Nội", image: "",
        description: "Áo dài truyền thống nhiều size, giá thuê 100.000 đ/ngày, giặt sạch sau mỗi lần cho thuê."
    }),
    sampleProduct(22, "huy", {
        name: "Ấm siêu tốc 1.8L",
        category: "Đồ gia dụng", type: "Mua bán", price: 100000,
        location: "Đà Nẵng", image: "",
        description: "Ấm siêu tốc inox 1.8L, tự ngắt khi sôi, dùng tốt, phù hợp phòng trọ."
    }),
    sampleProduct(23, "minh", {
        name: "Bàn học gấp gọn đa năng",
        category: "Đồ gia dụng", type: "Mua bán", price: 280000,
        location: "TP. Hồ Chí Minh", image: "",
        description: "Bàn gấp gọn dễ cất, chắc chắn, đặt vừa laptop và sách vở. Có thể giao trong nội thành."
    }),
    sampleProduct(24, "lan", {
        name: "Máy ảnh film cho thuê",
        category: "Điện tử", type: "Cho thuê", price: 120000,
        location: "Hà Nội", image: "",
        description: "Máy ảnh film cho thuê 120.000 đ/ngày, đặt cọc 500.000 đ, tặng kèm 1 cuộn film."
    }),
    sampleProduct(25, "huy", {
        name: "Vợt cầu lông Yonex kèm bao vợt",
        category: "Khác", type: "Mua bán", price: 320000,
        location: "Đà Nẵng", image: "",
        description: "Vợt cầu lông Yonex nhẹ, cước mới căng, kèm bao đựng."
    }),
    sampleProduct(26, "minh", {
        name: "Đổi sách Marketing căn bản lấy sách Kế toán",
        category: "Sách", type: "Trao đổi", price: 0,
        location: "TP. Hồ Chí Minh", image: "",
        description: "Mình có sách Marketing căn bản muốn đổi lấy giáo trình Nguyên lý kế toán, tình trạng sách tương đương."
    })
];

// ---- Ảnh sản phẩm thật: URL cố định, không lấy ảnh ngẫu nhiên ----
// Ảnh được chọn theo tên/model từng sản phẩm. Không sử dụng ảnh SVG nội bộ.
const SAMPLE_PHOTO_URLS = {
    1: "https://andreassonmusik.se/content/images/thumbs/0026167_yamaha-f310-natural.png",
    2: "https://s.turbifycdn.com/aah/hawkespublishing/calculus-with-early-transcendentals-2nd-edition-6.png",
    3: "https://vanphongphamhl.vn/upload_images/images/hoc-sinh-cap-2-nen-dung-may-tinh-nao-06.jpeg",
    4: "https://assets.mmsrg.com/isr/166325/c1/-/ASSET_MP_170168532",
    5: "https://m.media-amazon.com/images/I/5131awfU4KL._AC_US750_.jpg",
    6: "https://i00.eu/img/532/1600x1600/3poh1tyr/191783.jpg",
    7: "https://static-01.daraz.pk/p/b72a9070c8d963b6a2bd9ba8298786a7.jpg",
    8: "https://online.carrefour.com.tw/on/demandware.static/-/Sites-carrefour-tw-m-inner/default/dw175cab4a/images/large/3335309100101_NR_01.jpg",
    9: "https://www.gaabor-global.com/uploads/image/20250724/rc-25m01a4.webp",
    10: "https://product.hstatic.net/200000975051/product/ban_phim_co_co_day_motospeed_ck104_104_phim_rgb_blue_switch_led_4dae38c8a3bf4cce85df204611acc16c_master.jpg",
    11: "https://static.jazp.com/uploads_700x600/4c9de07fca926237a345e08ab2cd146e.jpg",
    12: "https://www.sony.ie/image/2a66874bf2e854f87212b408ec70c390?fmt=png-alpha&wid=960",
    13: "https://bimg.akulaku.net/goods/spu/460a2fd43fb14b3b8533fcb8b6d875283942.jpeg",
    14: "https://i.dell.com/is/image/DellContent/content/dam/images/products/laptops-and-2-in-1s/inspiron/15-3520-non-touch/in3520nt-cnb-05000ff090-bk.psd?%24S7-480wide%24=&layer=1&perspective=633%2C748%2C4367%2C748%2C4346%2C2850%2C651%2C2850&pos=-226%2C-623&src=is%7BDellContent%2Fadobe-658879730%3Fsize%3D4000%2C4000%7D",
    15: "https://i.ebayimg.com/images/g/m7QAAOSwZRBkoF5n/s-l500.jpg",
    16: "https://www.cengage.com/covers/imageServlet?catalog=cengage&epi=11445008294413586441298203520238937708&image_type=LRGFC",
    17: "https://st.bigc-cs.com/cdn-cgi/image/format%3Dwebp%2Cquality%3D90/public/media/catalog/product/92/00/0097855123992/0097855123992_5-20230927180221-.jpg",
    18: "https://productimages.biltema.com/v1/Image/product/xlarge/2000044213/1",
    19: "https://www.ellingtonpens.com/cdn/shop/files/01BrownJournalSet_fad9ad2f-e511-4651-814f-5bd79a8ff6b8.jpg?v=1701764516&width=1445",
    20: "https://studentmedicalstoregh.com/cdn/shop/products/IMG_76783.jpg?v=1681853195&width=1445",
    21: "https://img.ws.mms.shopee.vn/388c90b4ff3d5e001442e58a378d9140",
    22: "https://http2.mlstatic.com/D_Q_NP_2X_744339-MLB106670029579_022026-P.webp",
    23: "https://m.media-amazon.com/images/I/41vi8Fc8CUL._SL500_.jpg",
    24: "https://retrospekt.com/cdn/shop/files/RC-VR-1434_1_db5151cc-26cd-418d-be83-418456d72904.jpg?v=1739825030&width=2048",
    25: "https://down-tw.img.susercontent.com/file/sg-11134201-820mn-mo09rr60qc5g70",
    26: "https://learninglink.oup.com/protected/files/product/cover/1733219955918-9780198910817.jpg"
};

SAMPLE_PRODUCTS.forEach(function (product) {
    // Dùng URL ảnh cố định; nếu URL lỗi, giao diện hiển thị ảnh placeholder chung.
    product.image = SAMPLE_PHOTO_URLS[product.id] || "";
    product.imageFallback = "";
});

// Tăng phiên bản để người đã từng mở website cũng nhận được ảnh mới.
const SAMPLE_VERSION = "5";

function seedSampleData() {
    try {
        const raw = localStorage.getItem("products");

        // Lần đầu: nạp toàn bộ
        if (raw === null) {
            localStorage.setItem("products", JSON.stringify(SAMPLE_PRODUCTS));
            localStorage.setItem("sampleVersion", SAMPLE_VERSION);
            return;
        }

        // Đã có dữ liệu: chỉ bổ sung sản phẩm mẫu còn thiếu khi có phiên bản mới
        if (localStorage.getItem("sampleVersion") !== SAMPLE_VERSION) {
            let products = JSON.parse(raw);

            if (!Array.isArray(products)) products = [];

            const ids = products.map(function (item) {
                return String(item.id);
            });

            SAMPLE_PRODUCTS.forEach(function (item) {
                const index = ids.indexOf(String(item.id));

                if (index === -1) {
                    products.push(item);
                } else if (String(products[index].ownerId || "").indexOf("sample-") === 0) {
                    // Cập nhật ảnh cho sản phẩm mẫu cũ
                    products[index].image = item.image;
                    products[index].imageFallback = "";
                }
            });

            localStorage.setItem("products", JSON.stringify(products));
            localStorage.setItem("sampleVersion", SAMPLE_VERSION);
        }
    } catch (error) {
        console.error("Không thể nạp dữ liệu mẫu:", error);
    }
}

seedSampleData();
