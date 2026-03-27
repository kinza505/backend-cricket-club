import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import Jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

import dbConfig from './Db/config.js';
import User from './Db/register.js';  
import Contact from './Db/contact.js';
import Booking from './Db/booking.js';

const app = express();
const jwtKey = process.env.JWT_KEY || "secretKey";


import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve frontend dist folder
app.use(express.static(path.join(__dirname, "dist")));

// SPA routing - React ke liye
app.get(/^\/(?!stadium|register|login).*$/, (req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});


// ✅ SIMPLE CORS (FIXED)
app.use(cors());

// ✅ Body parser
app.use(express.json());

// ✅ Test route
app.get("/", (req, res) => {
  res.send("Backend working!");
});

// ================= REGISTER =================
app.post('/register', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();

    let result = user.toObject();
    delete result.password;

    Jwt.sign({ result }, jwtKey, { expiresIn: "2h" }, (err, token) => {
      if (err) return res.status(400).json({ message: "Token error" });

      res.json({
        message: "Register successful",
        register: result,
        auth: token
      });
    });

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ================= LOGIN =================
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).send({ message: "Fields required" });
    }

    const user = await User.findOne({ email, password }).select("-password");

    if (!user) {
      return res.status(404).send({ message: "Invalid Credentials" });
    }

    Jwt.sign({ user }, jwtKey, { expiresIn: "2h" }, (err, token) => {
      if (err) return res.status(500).send({ message: "Token error" });

      res.send({
        message: "Login successful",
        register: user,
        auth: token
      });
    });

  } catch (err) {
    res.status(500).send({ message: "Server error" });
  }
});

// ================= CONTACT =================
app.post("/contact", async (req, res) => {
  try {
    const newContact = new Contact(req.body);
    const result = await newContact.save();

    res.send({ success: true, data: result });

  } catch (err) {
    res.status(400).send({ success: false, message: err.message });
  }
});

// ================= BOOKINGS =================
const TOTAL_LIMITS = {
  Cricket: 25,
  Badminton: 20,
  Football: 15
};

// Get available seats
app.get("/available-seats", async (req, res) => {
  try {
    const cricketCount = await Booking.countDocuments({ sportName: "Cricket" });
    const badmintonCount = await Booking.countDocuments({ sportName: "Badminton" });
    const footballCount = await Booking.countDocuments({ sportName: "Football" });

    res.json({
      cricket: TOTAL_LIMITS.Cricket - cricketCount,
      badminton: TOTAL_LIMITS.Badminton - badmintonCount,
      football: TOTAL_LIMITS.Football - footballCount
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add booking
app.post("/bookings", async (req, res) => {
  try {
    const { sportName } = req.body;

    const currentBooked = await Booking.countDocuments({ sportName });

    if (currentBooked >= TOTAL_LIMITS[sportName]) {
      return res.status(400).json({
        success: false,
        message: "All seats have been booked."
      });
    }

    const booking = new Booking(req.body);
    await booking.save();

    res.status(200).json({
      success: true,
      message: "Booking Successful",
      availableSeats: TOTAL_LIMITS[sportName] - (currentBooked + 1)
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});

// Delete booking
app.delete('/stadium/bookings/:id', async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json({
      success: true,
      message: "Booking deleted successfully"
    });

  } catch (err) {
    res.status(500).json({
      message: "Error deleting booking",
      error: err.message
    });
  }
});

// Admin get bookings
app.get('/stadium/admin/bookings', async (req, res) => {
  try {
    const bookings = await Booking.find({});
    res.status(200).json(bookings);

  } catch (err) {
    res.status(500).json({
      message: "Error fetching bookings",
      error: err.message
    });
  }
});

// ================= SERVER =================
app.listen(process.env.PORT || 4000, () => {
  console.log(`🚀 Server running on port ${process.env.PORT || 4000}`);
});