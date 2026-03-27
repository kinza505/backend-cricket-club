import mongoose from "mongoose"; // 'require' ki jagah 'import'

const bookingSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    phone: String,
    city: String,
    date: String,
    day: String,
    accName: String,
    seatNumber: String,
    countryCode: String,
    sportName: String,
    price: Number,
    paymentMethod: String,
  },
  { timestamps: true }
);

// 'module.exports' ki jagah 'export default' use karein
export default mongoose.model("Booking", bookingSchema);