require("dotenv").config({ path: "../.env" });

const { GoogleGenAI } = require("@google/genai");


const express = require("express");

const app = express();
const PORT = 3000;

// CORS sozlamalari
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }

    next();
});

// JSON ma'lumotlarni qabul qilish
app.use(express.json());

// Bosh sahifa
app.get("/", (req, res) => {
    res.send("Turon AI serveri ishlayapti!");
});

// Server holatini tekshirish
app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "Turon AI backend tayyor!"
    });
});

// Chat API
app.post("/api/chat", (req, res) => {
    const message = req.body.message;

    if (typeof message !== "string" || message.trim() === "") {
        return res.status(400).json({
            status: "error",
            message: "Xabar bo'sh bo'lmasligi kerak!"
        });
    }

    const text = message.toLowerCase().trim();

    let reply = "";

    if (text.includes("salom") || text.includes("assalomu alaykum")) {
        reply = "Va alaykum assalom! Sizga qanday yordam bera olaman?";
    }
    else if (text.includes("isming")) {
        reply = "Mening ismim Turon AI!";
    }
    else if (text.includes("sen kimsan")) {
        reply = "Men Turon AI — sizning sun'iy intellekt yordamchingizman!";
    }
    else if (text.includes("kim yaratdi")) {
        reply = "Meni Muhammadqodir yaratmoqda!";
    }
    else if (text.includes("yaxshimisan")) {
        reply = "Rahmat, yaxshiman! Siz-chi?";
    }
    else if (text.includes("nima qila olasan")) {
        reply = "Men savollarga javob berish va ma'lumot topishda yordam beraman!";
    }
    else if (text.includes("rahmat")) {
        reply = "Arzimaydi! Yana qanday yordam kerak?";
    }
    else if (text.includes("o'zbekiston")) {
        reply = "O'zbekiston — Markaziy Osiyoda joylashgan davlat. Poytaxti Toshkent!";
    }
    else {
        reply = "Bu savolga hozircha javobim yo'q. Men hali o'rganish jarayonidaman!";
    }

    res.json({
        status: "success",
        userMessage: message,
        reply: reply
    });
});

// Serverni ishga tushirish
const server = app.listen(PORT, () => {
    console.log("Turon AI serveri ishga tushdi!");
    console.log(`Manzil: http://localhost:${PORT}`);
});

// Server xatolarini aniqlash
server.on("error", (error) => {
    console.error("Server xatosi:", error);
});

server.on("close", () => {
    console.log("Server yopildi!");
});