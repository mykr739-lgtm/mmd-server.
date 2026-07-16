const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const db = require("./database");

const app = express();

app.use(cors());
app.use(bodyParser.json());

// صفحه اصلی
app.get("/", (req, res) => {
    res.send("🎉 سرور MMD با موفقیت اجرا شد!");
});

// دریافت همه یادداشت‌ها
app.get("/notes", (req, res) => {

    db.all("SELECT * FROM notes ORDER BY id DESC", [], (err, rows) => {

        if (err) {
            return res.status(500).json({
                success: false,
                error: err.message
            });
        }

        res.json(rows);

    });

});

// ذخیره یادداشت جدید
app.post("/notes", (req, res) => {

    const { title, content } = req.body;

    if (!title || !content) {

        return res.status(400).json({
            success: false,
            message: "عنوان و متن الزامی است."
        });

    }

    db.run(
        "INSERT INTO notes(title, content) VALUES(?, ?)",
        [title, content],
        function (err) {

            if (err) {

                return res.status(500).json({
                    success: false,
                    error: err.message
                });

            }

            res.json({
                success: true,
                id: this.lastID,
                message: "یادداشت ذخیره شد."
            });

        }
    );

});

// حذف یادداشت
app.delete("/notes/:id", (req, res) => {

    db.run(
        "DELETE FROM notes WHERE id = ?",
        [req.params.id],
        function (err) {

            if (err) {
                return res.status(500).json({
                    success: false,
                    error: err.message
                });
            }

            res.json({
                success: true,
                message: "یادداشت حذف شد."
            });

        }
    );

});

// ویرایش یادداشت
app.put("/notes/:id", (req, res) => {

    const { title, content } = req.body;

    db.run(
        "UPDATE notes SET title = ?, content = ? WHERE id = ?",
        [title, content, req.params.id],
        function (err) {

            if (err) {
                return res.status(500).json({
                    success: false,
                    error: err.message
                });
            }

            res.json({
                success: true,
                message: "یادداشت ویرایش شد."
            });

        }
    );

});

// اجرای سرور
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
});