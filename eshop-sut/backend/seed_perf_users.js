const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Không thể kết nối CSDL:', err.message);
        process.exit(1);
    }
    console.log('Kết nối SQLite thành công tại:', dbPath);
});

const DEFAULT_PASSWORD = 'TestUser123!';
const TOTAL_USERS = 100;

db.serialize(() => {
    // Xóa các user test cũ nếu đã có để tránh trùng lặp
    db.run("DELETE FROM users WHERE email LIKE 'user%@eshop.com'", (err) => {
        if (err) console.error('Lỗi xóa user cũ:', err.message);
    });

    const stmt = db.prepare(`
        INSERT INTO users (name, email, password, role, login_attempts, locked_until, shipping_address, phone)
        VALUES (?, ?, ?, 'user', 0, NULL, ?, ?)
    `);

    for (let i = 1; i <= TOTAL_USERS; i++) {
        const idStr = String(i).padStart(3, '0');
        const name = `Virtual Tester ${idStr}`;
        const email = `user${idStr}@eshop.com`;
        const address = `${i * 10} Nguyen Trai, Phuong ${(i % 14) + 1}, Quan 5, TP.HCM`;
        const phone = `090${String(1000000 + i).slice(1)}`;

        stmt.run(name, email, DEFAULT_PASSWORD, address, phone);
    }

    stmt.finalize((err) => {
        if (err) {
            console.error('Lỗi khi seed users:', err.message);
        } else {
            console.log(`Đã seed thành công ${TOTAL_USERS} tài khoản test hợp lệ vào database.sqlite!`);
        }
        db.close();
    });
});
