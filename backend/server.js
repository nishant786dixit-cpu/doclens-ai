
require("dotenv").config();

const { GoogleGenAI } = require("@google/genai")

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const fs = require("fs");
const pdf = require("pdf-parse");

console.log(process.env.GEMINI_API_KEY);

const app = express();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },

    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`)
    }
});

const upload = multer({ storage });

app.use(cors());
app.use(express.json());

const PORT = 5000;

app.get("/", (req, res) => {
    res.send("DocLens AI Backend Running 🚀")
});

app.post("/upload", upload.single("document"), async (req, res) => {
    const fileBuffer = fs.readFileSync(req.file.path);
    const pdfData = await pdf(fileBuffer);
    console.log(pdfData.text);

    try {
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: `
        You are DocLens AI.

        Summarize the following document in simple English.

        Document:
        ${pdfData.text}
        `,
        });

        res.json({
            success: true,
            message: "Document uploaded successfully!",
            aiResponse: response.text,
            file: req.file,
        });

        } catch (error) {
        console.error("Gemini Error:", error);

        res.status(500).json({
            success: false,
            message: "AI analysis failed.",
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

















