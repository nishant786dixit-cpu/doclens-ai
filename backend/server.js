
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

if (!fs.existsSync("uploads")) {
    fs.mkdirSync("uploads");
}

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

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
    res.send("DocLens AI Backend Running 🚀")
});

app.post("/upload", upload.single("document"), async (req, res) => {

    if (req.file.mimetype !== "application/pdf") {
        return res.status(400).json({
            success: false,
            message: "Only PDF documents are supported.",
        });
    }

    const fileBuffer = fs.readFileSync(req.file.path);
    const pdfData = await pdf(fileBuffer);
    console.log(pdfData.text);

    try {
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: `
            You are DocLens AI.

            Your job is to help ordinary people understand documents before they sign them.

            Analyze the following document and respond in Markdown using EXACTLY these headings:

            ## 📄 Summary

            ## 👦 Explain Like I'm 15

            ## ⚠️ Key Risks

            ## ✅ Recommended Actions

            Do not change the headings.
            Do not add extra headings.
            Use bullet points where appropriate..

            Document:
            ${pdfData.text}
            `,
        });

        try {
            fs.unlinkSync(req.file.path);
            console.log("File deleted successfully");
        } catch (err) {
            console.error("Could not delete uploaded file:", err);
        }

        res.json({
            success: true,
            message: "Document analyzed successfully!",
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

















