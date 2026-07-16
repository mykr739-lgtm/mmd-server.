const sqlite3 = require("sqlite3").verbose();

// ایجاد یا باز کردن دیتابیس
const db = new sqlite3.Database("./database.db", (err) => {

    if (err) {
        console.log("خطا در اتصال به دیتابیس:", err.message);
    } else {
        console.log("✅ دیتابیس با موفقیت متصل شد.");
    }

});

// جدول یادداشت‌ها
db.run(`
CREATE TABLE IF NOT EXISTS notes (

    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL

)
`);

// جدول پروژه‌ها
db.run(`
CREATE TABLE IF NOT EXISTS projects (

    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    status TEXT

)
`);

// جدول گالری
db.run(`
CREATE TABLE IF NOT EXISTS gallery (

    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    image TEXT

)
`);

module.exports = db;