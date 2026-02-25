let names = ["iPhone 15", "Samsung S23", "Oppo Reno", "Xiaomi 13", "Nokia C20"];
let prices = [1200, 900, 450, 600, 80];
let stocks = [10, 5, 0, 8, 15];

function showProducts(names, prices, minPrice) {
    let premiumList = [];

    for (let i = 0; i < names.length; i++) {
        if (prices[i] > minPrice) {
            premiumList.push(names[i]);
        }
    }

    let message = "Sản phẩm cao cấp (>" + minPrice + " USD):\n";

    if (premiumList.length > 0) {
        message += premiumList.join(", ");
    } else {
        message += "Không có";
    }

    alert(message);
}

function check(stocks, prices, minPrice) {
    let anyOutOfStock = false;
    let allAboveMin = true;
    for (let i = 0; i < stocks.length; i++) {
        if (stocks[i] === 0) {
            anyOutOfStock = true;
            break;
        }
    }
    for (let i = 0; i < prices.length; i++) {
        if (prices[i] <= minPrice) {
            allAboveMin = false;
            break;
        }
    }

    alert(
        "Kiểm tra kho:\n" +
        "- Có sản phẩm hết hàng: " + (anyOutOfStock ? "Có" : "Không") + "\n" +
        "- Tất cả giá > " + minPrice + " USD: " + (allAboveMin ? "Đúng" : "Sai")
    );
}

function total(prices, stocks) {
    let totalValue = 0;

    for (let i = 0; i < prices.length; i++) {
        totalValue += prices[i] * stocks[i];
    }

    alert("Tổng giá trị hàng trong kho: " + totalValue.toLocaleString() + " USD");
}

function discount(prices) {
    for (let i = 0; i < prices.length; i++) {
        prices[i] = prices[i] * 0.9;
    }

    alert("Đã giảm giá 10% cho tất cả sản phẩm!");
}

function searchProduct(names, prices, stocks, keyword) {
    let found = [];
    keyword = keyword.toLowerCase();

    for (let i = 0; i < names.length; i++) {
        if (names[i].toLowerCase().includes(keyword)) {
            found.push(
                names[i] + " - Giá: " + prices[i] + " USD - Kho: " + stocks[i]
            );
        }
    }

    if (found.length > 0) {
        alert("Kết quả:\n" + found.join("\n"));
    } else {
        alert("Không tìm thấy sản phẩm nào.");
    }
}

function showStockReport(names, stocks) {
    let report = [];

    for (let i = 0; i < names.length; i++) {
        let status;

        if (stocks[i] > 0) {
            status = "Còn hàng";
        } else {
            status = "Hết hàng";
        }

        report.push(names[i] + ": " + status + " (" + stocks[i] + ")");
    }

    alert("Báo cáo tồn kho:\n" + report.join("\n"));
}

function showMenu() {
    return prompt(
        "--- HỆ THỐNG QUẢN LÝ KHO HÀNG ---\n" +
        "1. Lọc sản phẩm cao cấp (>500)\n" +
        "2. Kiểm tra hết hàng / giá sàn\n" +
        "3. Tính tổng giá trị kho\n" +
        "4. Giảm giá 10% toàn bộ\n" +
        "5. Tìm sản phẩm theo tên\n" +
        "6. Báo cáo tồn kho\n" +
        "7. Thoát\n" +
        "Nhập lựa chọn (1-7):"
    );
}

let choice;

do {
    choice = showMenu();

    switch (Number(choice)) {
        case 1:
            showProducts(names, prices, 500);
            break;
        case 2:
            check(stocks, prices, 100);
            break;
        case 3:
            total(prices, stocks);
            break;
        case 4:
            discount(prices);
            break;
        case 5:
            let keyword = prompt("Nhập tên sản phẩm cần tìm:");
            searchProduct(names, prices, stocks, keyword);
            break;
        case 6:
            showStockReport(names, stocks);
            break;
        case 7:
            alert("Đã thoát. Hẹn gặp lại!");
            break;
        default:
            alert("Lựa chọn không hợp lệ. Vui lòng nhập từ 1 đến 7.");
    }

} while (choice !== null && Number(choice) !== 7);