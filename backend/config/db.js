// backend/config/db.js

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // تم إزالة الخيارات: useNewUrlParser و useUnifiedTopology
    const conn = await mongoose.connect(process.env.MONGO_URI);

    // عند نجاح الاتصال
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // عند فشل الاتصال
    console.error(`Error: ${error.message}`);
    // إيقاف العملية مع رمز فشل (1)
    process.exit(1);
  }
};

module.exports = connectDB;
