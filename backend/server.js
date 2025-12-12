// backend/server.js

const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

// لتحميل متغيرات البيئة من ملف .env
dotenv.config();

// إنشاء تطبيق Express
const app = express();

// استخدام Middleware
// للسماح للسيرفر بقراءة بيانات JSON في الطلبات
app.use(express.json());
// للسماح للفرونت إند بالوصول إلى الـ API
app.use(cors());

// مسار تجريبي (Route)
app.get("/", (req, res) => {
  res.send("API is running successfully!");
});

// تحديد المنفذ (Port)
const PORT = process.env.PORT || 5000;

// تشغيل السيرفر
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
