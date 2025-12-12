// backend/server.js

const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
// استيراد دالة الاتصال الجديدة
const connectDB = require('./config/db');

// لتحميل متغيرات البيئة من ملف .env
dotenv.config();

// استدعاء الاتصال بقاعدة البيانات
connectDB();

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
